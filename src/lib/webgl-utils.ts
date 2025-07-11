// WebGL support detection utilities

export const isWebGLSupported = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!context;
  } catch (error) {
    console.warn('WebGL detection failed:', error);
    return false;
  }
};

export const isWebGL2Supported = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    return !!context;
  } catch (error) {
    console.warn('WebGL2 detection failed:', error);
    return false;
  }
};

export const getWebGLInfo = () => {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  
  if (!gl || !(gl instanceof WebGLRenderingContext)) {
    return {
      supported: false,
      vendor: 'Unknown',
      renderer: 'Unknown',
      version: 'Unknown'
    };
  }

  return {
    supported: true,
    vendor: gl.getParameter(gl.VENDOR),
    renderer: gl.getParameter(gl.RENDERER),
    version: gl.getParameter(gl.VERSION)
  };
};

export const isMobileDevice = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const shouldUse3D = (): boolean => {
  // Check if WebGL is supported and if it's not a mobile device (for better performance)
  return isWebGLSupported() && !isMobileDevice();
};