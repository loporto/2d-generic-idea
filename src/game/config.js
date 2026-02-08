import MainScene from './scenes/MainScene'

export default {
  type: Phaser.AUTO,
  width: 960,
  height: 540,
  backgroundColor: '#1d1d1d',
  scene: [MainScene],
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  }
}
