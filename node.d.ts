declare namespace NodeJS {
  export interface Process {
    stdout: {
      write: (...args: unknown[]) => void;
    };
  }
}
