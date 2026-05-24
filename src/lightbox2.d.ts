declare module 'lightbox2' {
  interface LightboxOptions {
    resizeDuration?: number;
    wrapAround?: boolean;
    albumLabel?: string;
    fadeDuration?: number;
    imageFadeDuration?: number;
    positionFromTop?: number;
  }

  const lightbox: {
    option(options: LightboxOptions): void;
    start(): void;
    currentImageIndex: number;
  };

  export default lightbox;
}
