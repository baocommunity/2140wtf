import { describe, expect, it } from 'vitest';

import { relayToRouteParam, routeParamToRelay } from './platform';

describe('FIPS mesh relay route params', () => {
  it('round-trips an explicit wss:// mesh relay without downgrading to ws://', () => {
    const meshWss = 'wss://npub1test.fips:7777';
    expect(routeParamToRelay(relayToRouteParam(meshWss))).toBe(meshWss);
  });

  it('keeps a bare mesh host normalising to ws://', () => {
    expect(routeParamToRelay(relayToRouteParam('ws://npub1test.fips:7777'))).toBe(
      'ws://npub1test.fips:7777',
    );
    expect(routeParamToRelay(encodeURIComponent('npub1test.fips:7777'))).toBe(
      'ws://npub1test.fips:7777',
    );
  });

  it('still rejects the arbitrary ws: marker for a public host', () => {
    expect(routeParamToRelay(encodeURIComponent('ws:relay.example.com'))).toBeUndefined();
  });

  it('round-trips ordinary public relays', () => {
    expect(routeParamToRelay(relayToRouteParam('wss://relay.example.com/'))).toBe(
      'wss://relay.example.com',
    );
    expect(routeParamToRelay(relayToRouteParam('wss://relay.dreamith.to/'))).toBe(
      'wss://relay.dreamith.to',
    );
  });
});
