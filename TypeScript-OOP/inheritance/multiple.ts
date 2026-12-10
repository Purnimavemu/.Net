// Diagram 1: SmartPhone Application

interface Camera {

    takePhoto(): void;

    recordVideo(): void;
}

interface MusicPlayer {

    playMusic(): void;

    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {

    constructor(public brand: string) {}

    makeCall(): void {
        console.log(this.brand + " is making a call");
    }

    takePhoto(): void {
        console.log("Photo captured successfully");
    }

    recordVideo(): void {
        console.log("Video recording started");
    }

    playMusic(): void {
        console.log("Music is playing");
    }

    stopMusic(): void {
        console.log("Music stopped");
    }
}

console.log("SmartPhone Application");

let phone = new SmartPhone("Samsung");

phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();