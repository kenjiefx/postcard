interface Window {
  plunc: {
    create: (name: string) => {
      component: (name: string, callback: (...args: any[]) => void) => void;
    };
  };
}
