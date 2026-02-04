import { SvgProps } from "react-native-svg";

export interface PlutarIconProps extends SvgProps {
    type?: "rounded" | "sharp" | "solid";
    size?: number;
    color?: string;
    variant?: "stroke" | "duotone" | "twotone" | "bulk" | "solid";
}

export type PlutarIconComponent = React.FC<PlutarIconProps>;
