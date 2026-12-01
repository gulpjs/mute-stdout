declare module "node:process" {
  const process: {
    stdout: {
      write: (...args: any[]) => any;
    };
  };

  export default process;
}
