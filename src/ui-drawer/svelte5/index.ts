// The single entry of a Svelte 5 app: the element (same as `../svelte`, `register()` included) and the `drawer` JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import type { Color } from '@nativescript/core';
import type { DrawerEventData, DrawerProperties } from '..';

export { default } from '../svelte';

// The attributes are the `DrawerProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        // a drawer content is not an attribute of the drawer: the view puts `prop:<name>` on itself and the drawer takes it
        interface ViewAttributes {
            'prop:mainContent'?: boolean | string;
            'prop:leftDrawer'?: boolean | string;
            'prop:rightDrawer'?: boolean | string;
            'prop:bottomDrawer'?: boolean | string;
            'prop:topDrawer'?: boolean | string;
        }
        interface DrawerAttributes extends GridLayoutAttributes, Partial<Omit<DrawerProperties, 'backdropColor' | 'gestureEnabled' | 'backDropEnabled'>> {
            // converted by the plugin, so a template can write `backdropColor="#000000"` or `gestureEnabled="false"`
            backdropColor?: Color | string;
            gestureEnabled?: boolean | string;
            backDropEnabled?: boolean | string;
            'on:start'?: (args: DrawerEventData) => void;
            'on:end'?: (args: DrawerEventData) => void;
            'on:open'?: (args: DrawerEventData) => void;
            'on:close'?: (args: DrawerEventData) => void;
        }
        interface IntrinsicElements {
            drawer: DrawerAttributes;
        }
    }
}
