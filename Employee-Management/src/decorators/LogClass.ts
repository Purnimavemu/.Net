export function LogClass(constructor: Function): void {

    console.log("Class decorator executed");
    console.log("Class Name:", constructor.name);
}