export function LogMethod(
    target: object,
    methodName: string,
    descriptor: PropertyDescriptor
): void {

    let originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {

        console.log("Executing Method:", methodName);

        return originalMethod.apply(this, args);
    };
}