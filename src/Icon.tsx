import React from "react";
import * as Icons from "./all-icons";
import { PlutarIconProps } from "./types";

export type IconName = keyof typeof Icons;

export interface IconProps extends PlutarIconProps {
    icon: IconName;
}

const Icon: React.FC<IconProps> = ({ icon, ...props }) => {
    const IconComponent = Icons[icon];

    if (!IconComponent) {
        console.warn(`Icon "${icon}" not found.`);
        return null;
    }

    return <IconComponent {...props} />;
};

export default Icon;
