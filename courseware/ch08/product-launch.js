// 仅在讲师机点击双开按钮后请求服务。浏览器不向服务发送产品地址或系统命令。
(() => {
  async function launch(id) {
    const response = await fetch('/__ch08/products', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({id}), redirect: 'error', signal: AbortSignal.timeout(7000),
    });
    if ([404, 501].includes(response.status)) return null;
    return response.ok && (await response.json()).ok === true;
  }

  if (location.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(location.hostname)) {
    if (location.pathname !== '/__ch08/product-bridge') {
      window.ch08OpenProducts = launch;
      return;
    }
    // 该页面由本机服务限制为只能嵌入在文件课件里。只把专用消息端口交给上层页。
    if (parent === window || parent !== top) return;
    const {port1, port2} = new MessageChannel();
    port1.onmessage = async event => {
      if (event.data !== '8.1-2') return;
      port1.onmessage = null;
      port1.postMessage(await launch(event.data).catch(() => false));
      port1.close();
    };
    parent.postMessage('ch08-products', '*', [port2]);
    return;
  }

  if (location.protocol !== 'file:') return;
  const origin = 'http://127.0.0.1:8881';
  // 本地文件在点击前完全离线。未连接时可尝试浏览器双开，已发出请求后避免重复打开。
  window.ch08OpenProducts = id => new Promise(resolve => {
    const bridge = document.createElement('iframe');
    bridge.hidden = true;
    bridge.src = origin + '/__ch08/product-bridge';
    let service;
    let timeout = setTimeout(() => finish(null), 1500);
    function finish(result) {
      clearTimeout(timeout);
      window.removeEventListener('message', connect);
      service?.close();
      bridge.remove();
      resolve(result);
    }
    function connect(event) {
      if (event.source !== bridge.contentWindow || event.origin !== origin || event.data !== 'ch08-products') return;
      service = event.ports[0];
      if (!service) return;
      window.removeEventListener('message', connect);
      clearTimeout(timeout);
      timeout = setTimeout(() => finish(false), 8000);
      service.onmessage = result => finish(result.data);
      service.postMessage(id);
    }
    window.addEventListener('message', connect);
    document.body.append(bridge);
  });
})();
