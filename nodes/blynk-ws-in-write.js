module.exports = (RED) => {
  function BlynkInWriteNode(n) {
    RED.nodes.createNode(this, n);
    this.client = n.client;
    const node = this;
    this.blynkClient = RED.nodes.getNode(this.client);
    this.nodeType = 'write';
    this.pin = n.pin;
    this.pin_all = n.pin_all;

    if (this.pin_all) this.connected_label = RED._('blynk-ws-in-write.status.connected-all');
    else this.connected_label = RED._('blynk-ws-in-write.status.connected-fixed') + this.pin;

    if (this.blynkClient) {
      this.blynkClient.registerInputNode(this);

      this.blynkClient.subscribe(node, 'opened', (n) => {
        node.status({
          fill: 'yellow',
          shape: 'dot',
          text: RED._('blynk-ws-in-write.status.connecting') + n,
        });
      });
      this.blynkClient.subscribe(node, 'connected', () => {
        node.status({
          fill: 'green',
          shape: 'dot',
          text: node.connected_label,
        });
      });
      this.blynkClient.subscribe(node, 'error', () => {
        node.status({
          fill: 'red',
          shape: 'ring',
          text: 'blynk-ws-in-write.status.error',
        });
      });
      this.blynkClient.subscribe(node, 'closed', () => {
        node.status({
          fill: 'red',
          shape: 'ring',
          text: 'blynk-ws-in-write.status.disconnected',
        });
      });
      this.blynkClient.subscribe(node, 'disabled', () => {
        node.status({
          fill: 'red',
          shape: 'dot',
          text: 'blynk-ws-in-write.status.disabled',
        });
      });
    } else {
      this.error(RED._('blynk-ws-in-write.errors.missing-conf'));
    }

    this.on('close', () => {
      if (node.blynkClient) {
        node.blynkClient.removeInputNode(node);
      }
    });
  }

  RED.nodes.registerType('blynk-ws-in-write', BlynkInWriteNode);
};
