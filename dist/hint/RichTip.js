/**
 * @fileoverview RichTip: the element that holds a rich delegated tip, its
 * content rendered on the server like any other markup. It is a hidden hint
 * popover: the targets that name it are described by it while it is hidden,
 * and `TipLayer` shows it, in place, anchored to the target. Its content is
 * never cloned or moved, and holds no links or controls (an ARIA tooltip).
 *
 * @module packages/react/src/hint/RichTip
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */
'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { ARKHE_CLASS, richTipElementAttrs } from '@arkhe/core';
/**
 * Renders a rich tip's element, hidden until `TipLayer` shows it.
 *
 * @component
 * @param {RichTipProps} props - Id, element kind, content.
 * @returns {JSX.Element} Hint popover.
 */
export const RichTip = ({ id, inline, children, }) => {
    const Tag = inline ? 'span' : 'div';
    return (_jsx(Tag, { className: ARKHE_CLASS, ...richTipElementAttrs(id), children: children }));
};
