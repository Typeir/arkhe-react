/**
 * @fileoverview Separator: a focusable bar between two panes that resizes
 * the one it controls, on core `SeparatorDrag`. The host applies the size to
 * its pane; the bar reports it and never measures the pane.
 *
 * @module packages/react/src/section/Separator
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ARKHE_CLASS, clampSize, partAttrs, SEPARATOR_STEP, separatorAttrs, SeparatorDrag, } from '@arkhe/core';
import { useEffect, useEffectEvent, useRef } from 'react';
import { useControllable } from '../base/useControllable.js';
/**
 * Renders a separator bar. Drag it, or focus it and use the arrow keys,
 * Home, End and Enter; a double-click resets the size.
 *
 * @component
 * @param {SeparatorProps} props - Component props.
 * @param {string} props.label - Accessible name.
 * @param {number} [props.value] - Controlled size, px.
 * @param {number} props.defaultValue - First and reset size, px.
 * @param {(value: number) => void} [props.onValueChange] - Every size change.
 * @param {(value: number) => void} [props.onValueCommit] - Size once an interaction ends.
 * @param {number} props.min - Smallest size, px.
 * @param {number} props.max - Largest size, px.
 * @param {number} [props.step] - Arrow key step, px.
 * @param {SeparatorOrientation} [props.orientation] - Way the bar lies.
 * @param {boolean} [props.reverse] - The pane sits after the bar.
 * @param {string} [props.controls] - Id of the pane resized.
 * @returns {JSX.Element} Separator bar.
 */
export const Separator = ({ label, value, defaultValue, onValueChange, onValueCommit, min, max, step = SEPARATOR_STEP, orientation = 'vertical', reverse = false, controls, }) => {
    const bar = useRef(null);
    const size = useControllable({
        value,
        defaultValue: clampSize(defaultValue, min, max),
        onChange: onValueChange,
    });
    const rules = {
        min,
        max,
        defaultValue,
        step,
        orientation,
        reverse,
    };
    const now = clampSize(size.current, min, max);
    const readValue = useEffectEvent(() => now);
    const readRules = useEffectEvent(() => rules);
    const change = useEffectEvent((next) => {
        size.commit(next);
    });
    const commit = useEffectEvent((next) => {
        onValueCommit?.(next);
    });
    useEffect(() => {
        const drag = new SeparatorDrag({
            bar: () => bar.current,
            value: () => readValue(),
            rules: () => readRules(),
            change: (next) => {
                change(next);
            },
            commit: (next) => {
                commit(next);
            },
        });
        return drag.attach();
    }, []);
    return (_jsx("div", { ref: bar, className: ARKHE_CLASS, ...partAttrs('separator', 'root'), ...separatorAttrs(now, rules, label, controls), tabIndex: 0, children: _jsxs("span", { ...partAttrs('separator', 'grip'), "aria-hidden": 'true', children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }) }));
};
