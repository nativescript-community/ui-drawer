// Types only, for @nativescript-community/svelte-native >= 5 (svelte-check): `import '@nativescript-community/ui-drawer/svelte5'`.
// The runtime binding is `../svelte` (`DrawerElement.register()`), it works with svelte-native 5 too.
import type { Color } from '@nativescript/core';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';
import type { DrawerEventData, DrawerProperties } from '..';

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
