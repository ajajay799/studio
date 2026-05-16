import Phaser from 'phaser';
export class NeonArenaScene extends Phaser.Scene {
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys; worm!: Phaser.GameObjects.Arc;
  create() {
    this.add.rectangle(2000, 2000, 4000, 4000, 0x101020).setStrokeStyle(4, 0x22ffee);
    this.cameras.main.setBounds(0, 0, 4000, 4000);
    this.worm = this.add.circle(2000, 2000, 16, 0x00ffe1);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.cameras.main.startFollow(this.worm, true, 0.1, 0.1);
  }
  update(_t:number, d:number){ const s = 0.25*d; if(this.cursors.left.isDown)this.worm.x-=s; if(this.cursors.right.isDown)this.worm.x+=s; if(this.cursors.up.isDown)this.worm.y-=s; if(this.cursors.down.isDown)this.worm.y+=s; }
}
