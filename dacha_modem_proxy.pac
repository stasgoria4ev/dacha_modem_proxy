function FindProxyForURL(url, host) {
  if (shExpMatch(host, "*192.168.8.1")) {
    return "PROXY 172.16.1.33:8080";
  }
  return "DIRECT";
}
