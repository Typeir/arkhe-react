import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders a row of links to sibling pages under a rule.
 *
 * @component
 * @param {PagerProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {ReactNode} props.children - Links.
 * @returns {JSX.Element} Navigation.
 */
export const Pager = ({ label, children }) => (_jsx("nav", { className: ARKHE_CLASS, ...partAttrs('pager', 'root'), "aria-label": label, children: children }));
