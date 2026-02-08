import Phaser from 'phaser'

export default class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene')
  }

  preload() {
    // load assets here
  }

  create() {
    this.add.text(100, 100, 'My template game', {
      fontSize: '32px',
      color: '#ffffff'
    })
  }
}
