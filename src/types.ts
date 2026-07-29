import * as React from "react";

export interface PlutarIconProps extends React.SVGProps<SVGSVGElement> {
    type?: "rounded" | "sharp" | "solid";
    size?: number;
    color?: string;
    variant?: "stroke" | "duotone" | "twotone" | "bulk" | "solid";
}

export type PlutarIconComponent = React.FC<PlutarIconProps>;
