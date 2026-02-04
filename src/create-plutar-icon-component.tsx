import React, { forwardRef } from "react";
import { Svg, Path, Circle, Rect, G } from "react-native-svg";
import { PlutarIconProps } from "./types";

const SVG_ELEMENTS: Record<string, any> = {
    path: Path,
    circle: Circle,
    rect: Rect,
    g: G,
};

const createPlutarIconComponent = (
    iconName: string,
    iconData: any
): React.FC<PlutarIconProps> => {
    const IconComponent = forwardRef<any, PlutarIconProps>(
        (
            {
                color = "currentColor",
                size = 24,
                variant = "stroke",
                type = "rounded",
                ...props
            },
            ref
        ) => {
            const iconKey = `${variant}.${type}`;
            const paths = iconData[iconKey] || [];

            const children = paths.map(([element, attrs]: [string, any], index: number) => {
                const Component = SVG_ELEMENTS[element];
                if (!Component) {
                    console.warn(`Unsupported SVG element: ${element}`);
                    return null;
                }

                const componentProps = { ...attrs };

                // Apply color to fill/stroke if they are set to "currentColor" in data
                // or just apply them based on the variant logic if needed.
                // The original code did:
                if (componentProps.fill) componentProps.fill = color;
                if (componentProps.stroke) componentProps.stroke = color;

                return <Component key={index} {...componentProps} />;
            });

            return (
                <Svg
                    ref={ref}
                    width={size}
                    height={size}
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth={1.5}
                    {...props}
                >
                    {children}
                </Svg>
            );
        }
    );

    IconComponent.displayName = `${iconName}Icon`;

    return IconComponent;
};

export default createPlutarIconComponent;
