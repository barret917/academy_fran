/// <reference types="vite/client" />

declare module '*.svg?react' {
  import { ReactComponent as Component } from 'react';
  const value: Component;
  export default value;
}