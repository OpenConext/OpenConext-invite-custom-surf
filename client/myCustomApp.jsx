import Logo from "./logo.svg";

// Slots: appLogo (sidebar brand logo), footerLogo (footer logo). Omit a slot to keep the default, null removes the logo.
export const appCustomization = {
    appLogo: <Logo/>,
    footerLogo: undefined,
};
