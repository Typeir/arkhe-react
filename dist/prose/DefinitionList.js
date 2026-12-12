import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders terms beside their descriptions.
 *
 * @component
 * @param {DefinitionListProps} props - Component props.
 * @returns {JSX.Element} Description list.
 */
export const DefinitionList = ({ children, }) => (_jsx("dl", { className: ARKHE_CLASS, ...partAttrs('definition-list', 'root'), children: children }));
