import Phaser from 'phaser'
// import { LuaFactory }  from 'wasmoon'

// // Initialize a new lua environment factory
// // You can pass the wasm location as the first argument, useful if you are using wasmoon on a web environment and want to host the file by yourself
// const factory = new LuaFactory()
// // Create a standalone lua environment from the factory
// const lua = await factory.createEngine()

// try {
//     // Set a JS function to be a global lua function
//     lua.global.set('sum', (x: number, y: number) => x + y)
//     // Run a lua string
//     await lua.doString(`
//     print(sum(10, 10))
//     function multiply(x, y)
//         return x * y
//     end
//     `)
//     // Get a global lua function as a JS function
//     const multiply = lua.global.get('multiply')
//     console.log(multiply(10, 10))
    
// } finally {
//     // Close the lua environment, so it can be freed
//     lua.global.close()
    
// }


class Example extends Phaser.Scene
{
    preload ()
    {
        
    }

    create ()
    {

        
        const logo = this.physics.add.sprite(100, 100, "logo");

        logo.setVelocity(100, 200);
        logo.setBounce(1, 1);
        logo.setCollideWorldBounds(true);
    }
}
const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: Example,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {x:0, y: 200 }
        }
    }
};

const StartGame = (parent) => {

    return new Phaser.Game({ ...config, parent });

}

export default StartGame;