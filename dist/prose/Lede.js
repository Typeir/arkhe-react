import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders an opening paragraph.
 *
 * @component
 * @param {LedeProps} props - Component props.
 * @returns {JSX.Element} Paragraph.
 */
export const Lede = ({ children }) => (_jsx("p", { className: ARKHE_CLASS, ...partAttrs('lede', 'root'), children: children }));
