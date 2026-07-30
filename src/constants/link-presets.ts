import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";

import { LinkPreset, type NavBarLink } from "@/types/config";

export const LinkPresets: Record<LinkPreset, NavBarLink> = {
	[LinkPreset.Home]: {
		name: i18n(I18nKey.home),
		url: "/",
		icon: "material-symbols:home",
	},
	[LinkPreset.Archive]: {
		name: i18n(I18nKey.archive),
		url: "/archive/",
		icon: "material-symbols:archive",
	},
	[LinkPreset.Watchlist]: {
		name: i18n(I18nKey.watchlist),
		url: "/watchlist/",
		icon: "material-symbols:video-library-rounded",
	},
	[LinkPreset.Experiences]: {
		name: i18n(I18nKey.experiences),
		url: "/experiences/",
		icon: "material-symbols:auto-stories-rounded",
	},
	[LinkPreset.Albums]: {
		name: i18n(I18nKey.albums),
		url: "/albums/",
		icon: "material-symbols:photo-library",
	},
	[LinkPreset.Projects]: {
		name: i18n(I18nKey.projects),
		url: "/projects/",
		icon: "material-symbols:work",
	},
	[LinkPreset.Skills]: {
		name: i18n(I18nKey.skills),
		url: "/skills/",
		icon: "material-symbols:psychology",
	},
	[LinkPreset.Timeline]: {
		name: i18n(I18nKey.timeline),
		url: "/timeline/",
		icon: "material-symbols:timeline",
	},
};
