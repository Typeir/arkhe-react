import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders a small secondary paragraph.
 *
 * @component
 * @param {SmallProps} props - Component props.
 * @returns {JSX.Element} Paragraph.
 */
export const Small = ({ children }) => (_jsx("p", { className: ARKHE_CLASS, ...partAttrs('small', 'root'), children: children }));
