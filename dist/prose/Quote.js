import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders a block quotation.
 *
 * @component
 * @param {QuoteProps} props - Component props.
 * @returns {JSX.Element} Block quotation.
 */
export const Quote = ({ children }) => (_jsx("blockquote", { className: ARKHE_CLASS, ...partAttrs('quote', 'root'), children: children }));
