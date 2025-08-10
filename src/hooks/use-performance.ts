import { useEffect, useCallback, useRef } from 'react';

interface PerformanceConfig {
  enableThrottling?: boolean;
  throttleDelay?: number;
  enableReducedMotion?: boolean;
}

export const usePerformance = (config: PerformanceConfig = {}) => {
  const {
    enableThrottling = true,
    throttleDelay = 16, // ~60fps
    enableReducedMotion = true,
  } = config;

  const lastCallTime = useRef(0);
  const prefersReducedMotion = useRef(false);

  // Check for reduced motion preference
  useEffect(() => {
    if (enableReducedMotion) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      prefersReducedMotion.current = mediaQuery.matches;
      
      const handleChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion.current = e.matches;
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [enableReducedMotion]);

  // Throttled callback creator
  const createThrottledCallback = useCallback(
    <T extends (...args: any[]) => any>(callback: T): T => {
      if (!enableThrottling) return callback;

      return ((...args: Parameters<T>) => {
        const now = Date.now();
        if (now - lastCallTime.current >= throttleDelay) {
          lastCallTime.current = now;
          return callback(...args);
        }
      }) as T;
    },
    [enableThrottling, throttleDelay]
  );

  // Debounced callback creator
  const createDebouncedCallback = useCallback(
    <T extends (...args: any[]) => any>(callback: T, delay: number = 300): T => {
      const timeoutRef = useRef<NodeJS.Timeout>();

      return ((...args: Parameters<T>) => {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => callback(...args), delay);
      }) as T;
    },
    []
  );

  // Check if device is mobile
  const isMobile = useCallback(() => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }, []);

  // Check if device has low performance
  const isLowPerformanceDevice = useCallback(() => {
    // Check for low-end device indicators
    const connection = (navigator as any).connection;
    const lowEndConnection = connection && (
      connection.effectiveType === '2g' || 
      connection.effectiveType === 'slow-2g'
    );
    
    const lowMemory = (navigator as any).deviceMemory && (navigator as any).deviceMemory < 4;
    const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    return lowEndConnection || lowMemory || lowCores || isMobile();
  }, [isMobile]);

  return {
    createThrottledCallback,
    createDebouncedCallback,
    prefersReducedMotion: prefersReducedMotion.current,
    isMobile: isMobile(),
    isLowPerformanceDevice: isLowPerformanceDevice(),
  };
};

// Performance monitoring utilities
export const measurePerformance = (name: string, fn: () => void) => {
  if (typeof performance !== 'undefined' && performance.mark) {
    performance.mark(`${name}-start`);
    fn();
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
  } else {
    fn();
  }
};

// Image loading optimization
export const useOptimizedImageLoading = () => {
  const supportsWebP = useRef<boolean | null>(null);
  
  useEffect(() => {
    // Check WebP support
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const dataURL = canvas.toDataURL('image/webp');
      supportsWebP.current = dataURL.indexOf('webp') !== -1;
    };
    
    checkWebPSupport();
  }, []);

  const getOptimizedImageUrl = useCallback((url: string, width?: number, height?: number) => {
    // For external URLs (like Unsplash), add optimization parameters
    if (url.includes('unsplash.com')) {
      const params = new URLSearchParams();
      if (width) params.set('w', width.toString());
      if (height) params.set('h', height.toString());
      params.set('fit', 'crop');
      params.set('auto', 'format,compress');
      if (supportsWebP.current) params.set('fm', 'webp');
      
      return `${url}&${params.toString()}`;
    }
    
    return url;
  }, []);

  return { getOptimizedImageUrl, supportsWebP: supportsWebP.current };
};