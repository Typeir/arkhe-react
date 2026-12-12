import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ARKHE_CLASS, calloutAttrs, calloutTag, hasText, partAttrs, } from '@arkhe/core';
/**
 * Renders a side note. A toned note shows a tag, so colour alone never
 * tells tones apart unless the host empties it.
 *
 * @component
 * @param {CalloutProps} props - Component props.
 * @param {CalloutTone} [props.tone] - Colour.
 * @param {CalloutSize} [props.size] - Weight.
 * @param {string} [props.tag] - Label before the text.
 * @param {ReactNode} props.children - Note text.
 * @returns {JSX.Element} Callout.
 */
export const Callout = ({ tone = 'neutral', size = 'm', tag, children, }) => {
    const shown = calloutTag(tone, tag);
    return (_jsxs("div", { className: ARKHE_CLASS, ...partAttrs('callout', 'root'), ...calloutAttrs(tone, size), children: [hasText(shown) ? _jsx("b", { ...partAttrs('callout', 'tag'), children: shown }) : null, children] }));
};
