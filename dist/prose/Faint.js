import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders a faint inline aside.
 *
 * @component
 * @param {FaintProps} props - Component props.
 * @returns {JSX.Element} Span.
 */
export const Faint = ({ children }) => (_jsx("span", { className: ARKHE_CLASS, ...partAttrs('faint', 'root'), children: children }));
