import { jest } from '@jest/globals';

export const verify = jest.fn();
export const sign = jest.fn();
export const decode = jest.fn();

export default {
  verify,
  sign,
  decode,
};
