export function Required(
    target: object,
    propertyName: string
): void {

    let values = new WeakMap<object, string | number>();

    Object.defineProperty(target, propertyName, {

        get: function () {
            return values.get(this);
        },

        set: function (value: string | number) {

            if (
                value === undefined ||
                value === null ||
                String(value).trim() === ""
            ) {
                throw new Error(propertyName + " is required");
            }

            values.set(this, value);
        },

        configurable: true,
        enumerable: true
    });
}