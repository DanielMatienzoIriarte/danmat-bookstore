declare module 'helmet' {
  import type { RequestHandler } from 'express';

  interface HelmetOptions {
    contentSecurityPolicy?: boolean | Record<string, any>;
    crossOriginEmbedderPolicy?: boolean | Record<string, any>;
    crossOriginOpenerPolicy?: boolean | Record<string, any>;
    crossOriginResourcePolicy?: boolean | Record<string, any>;
    dnsPrefetchControl?: boolean | Record<string, any>;
    frameguard?: boolean | Record<string, any>;
    hidePoweredBy?: boolean;
    hsts?: boolean | Record<string, any>;
    ieNoOpen?: boolean;
    noSniff?: boolean;
    originAgentCluster?: boolean;
    permittedCrossDomainPolicies?: boolean | Record<string, any>;
    referrerPolicy?: boolean | Record<string, any>;
    xssFilter?: boolean;
  }

  function helmet(options?: HelmetOptions): RequestHandler;

  namespace helmet {
    function contentSecurityPolicy(options?: any): RequestHandler;
    function crossOriginEmbedderPolicy(options?: any): RequestHandler;
    function crossOriginOpenerPolicy(options?: any): RequestHandler;
    function crossOriginResourcePolicy(options?: any): RequestHandler;
    function dnsPrefetchControl(options?: any): RequestHandler;
    function frameguard(options?: any): RequestHandler;
    function hidePoweredBy(options?: any): RequestHandler;
    function hsts(options?: any): RequestHandler;
    function ieNoOpen(options?: any): RequestHandler;
    function noSniff(options?: any): RequestHandler;
    function originAgentCluster(options?: any): RequestHandler;
    function permittedCrossDomainPolicies(options?: any): RequestHandler;
    function referrerPolicy(options?: any): RequestHandler;
    function xssFilter(options?: any): RequestHandler;
  }

  export default helmet;
}
