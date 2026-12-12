import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, partAttrs } from '@arkhe/core';
/**
 * Renders the trail of links above a page title.
 *
 * @component
 * @param {BreadcrumbProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {ReactNode} props.children - Links.
 * @returns {JSX.Element} Navigation.
 */
export const Breadcrumb = ({ label, children, }) => (_jsx("nav", { className: ARKHE_CLASS, ...partAttrs('breadcrumb', 'root'), "aria-label": label, children: children }));
