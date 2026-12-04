import { useState } from 'react';
import { MainPageId, ProgramId, SkySubSection } from '../types/navigation';

export const IMAGES = {
  brandLogo: '/src/assets/images/orion_logo_1796327857050.jpg',
  heroOrionM42:
    'https://lh3.googleusercontent.com/aida/ALJJyrBAnMiCKqe9TA3gZIqDCh5n4P99aFbVZhouFOgzHwyRcBcCsTRQJqYDPfj889gyfRuLP-NeklOn0SXW7zcKSQsinBUcVoF_UjaCY7grchnhSElaBCMCpKVNqnBtq9w8tWdGvYd-eCjiBUllWLwKqfuHE-Kq4ZCckjtboeN8WIC6UiufKmxzAQbHcdi95TDa8vXlDIIcBiQCPs3q6l-rgpMjPgbpzPZ8AoDq7duJoWva',
  moonWaxingGibbous:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuASfCA9lNjr2APEFfRaXXVb2sajj5nuPrsa0VdHKb96IbBCJc9Lw3xCQWqfysZUOim6i9HxsiQSHSEOLPMIvWCeyvG92fLVbayrquruWlRWB9SWM9QA-l8_4M3h9FHXjru3zsP3QSf2q5e06ezoNQI421qiww6iKxeulJmCkfb149eHgT7NTKgf9YVYJ6XNy4JjCUmBzWuK_75KakdubAuWuWtrPE57cWBYTgo2vek',
  pleiadesWiki:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Pleiades_large.jpg/1280px-Pleiades_large.jpg',
  saturnWiki:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/1280px-Saturn_during_Equinox.jpg',
  jupiterHubble:
    'https://esahubble.org/media/archives/images/large/heic1410a.jpg',
  orionHubble:
    'https://esahubble.org/media/archives/images/screen/heic0601a.jpg',
  backyardDusk:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA-T4d_cf1glTyVNYxX9rpABfHexfhSadyzs4hy4X5qoeK26DlnrPKQqtG2qMaaFSqi7YtJrf8zHuXZM8g4blPprN01Tpjnsk468LDGkHMLzlxP1pg0Af4yaVyRDPAkPv26HI_VcmzLuunzUkBwUwM9RBumLMkwlbbOlZakRT6Y6K-xw86NEurak7-1VDqyttzb0iWuIKduRqbIcsRU2nYj4I9Xsf9P-h9KvCxeCYc',
  skyTonightHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrCU7IQPNCTngpmrZtkJHdYvNgaWiQBqt1wy2c3dUjfj57VMF0Z6hyfVrp0-LqA3pqh6gO7wj5lm231NEvUHR34TE4QKBDGShyjINS_8B1yDDPDRW9oJz-XC-WnYK-5IqvnsXiB0V4kfBvFLuA2NibPMnF41uj91VDGutkq03MQfihrCRA8fszlR7-CJcZuDj6aSBzKZlZ0FDmF5WAYACTfq-WMzhJvrERzw1Rlzj09q',
  moonCrescent:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ4mzYLEUKP5lQLd-Kp_ezxNUiEJBtGMRqfgxih0tOyq_-MTx7fvjLjqLKrgp5wMcN43VpJxTM3s5JOQpQkg4-_8xMZV0RIClTKvOUl8GZAKbu6YAtlS6B0WzNv8otehz_hsAkbwNtrN03V_K37k51BFRnPb3eLcFwcdowZhydW-PxrVbehhKg0UmLmNPx5FAS-551pLOaK-_GD-5efag4zoMbRNVRzQmkC3hEkyE',
  jupiterMoons:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCMGeFFftb5RvwClfxxQxqourDva9YSqPkWxexEr4eyVsTZv1lU5E-w3Gdy5XLpEg_k60zuqY9MOny7NEFUm4iGOSmb0osOEYLVhOrmnf4_NL2fI7SGEXq57jrl-c_iWC8nWVB6Czx_oUsm9ImL96xsX7axKPdKDtZCzngXs69f5B_pNW5EtC526c-6Nu7N-9jdWhgmX5xUHr2-jfKGDTi2uDtpbMoR5bIL9JDxGJA',
  pleiadesSky:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD9y1tVevzeeT8tg1icqTnnn7sNVryVlPgHfNz4grD7yFqPNgA4Ooj_d6KTSNmPi6M-3u-OPYXnqtXu4Bcgf6Lz7FjPJ_xcVcMOBU9glTUoiE2RYeB1sf1DVdH6nQJcXdroL77LDDKupdsKobthUH-TYV5wXqIaD3ZCQuLRUWbQuq0P7F0b_bgSsHIlCu6LxkcL9YW4uqYg2sjDEKepuCZiJ71_NtLs0Km0hrUI5UY',
  saturnSky:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDs45Cbyy_SUHL9ipwqcH6dA0UX2Qwtvo1jzJVPpNgEQzTiaX0Hdgu_gPcDvTe_FwCi5j8hjBpGvcW1hHOYR-oWma-Hq_BJv9wjo6JEK3Z4NZnf5FNKfyXrnm2EDFyx0aSV3WvU7a_MW7GtBvCo5ntOo7trBupcnRLPpX5IGbtpelmbABghcC0wlcn8bul9Zzp_S_UGyx8QBB_AI7-27VbMLzYIClwKiWK0oxncw0',
  moonTerminator:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAl-VTk3rm2jaqEDG-8lUXd4fyzd-EPOQ34_cr-pbAq2CXnPfXE0rcJlb4k4kZHYi3x1cLzRm3FILYd_50Bn-N8BFlSoQ8ZVGObN7c_P4NJESNDB2PlQl3RSPK9naf48vNmXXkr45tOTTwTpXVF2PhrewSMdbDETHlTY84uD13ZTl4b40kqB2iTtPKpkoR68IHxfk3QHlgIEcaEGygSqn-he4jIdkGC5CmBxIxwbv4',
  milkyWaySpis:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBbYdKnP8X-jFySOfquodCLwkvRT7R9_AeLQrm9xAMLLHPJWx6bIs-yR-M1LFzceBoyGp5Y1VnBAPzdIkO28U6HDH6YAZkIylcJ4e383JK3HoxOE9xV2x_beh2OB0DlmnhWEW0OgJhl_YdcFmwGAJ1cMGHxjA6ej8MXTxfBWntNjMWVH5AQloCItxoIH3tovqwbzKkxMqPjzDqc2Hef3gu0ncf-64jDb3mpKRFw3Co',
  contactNightSky:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAeK5q68UmNOWpfDTVN3dMe--RgmfP5JlBHq3RWNroBkC4GEx3AhG4K4EuQkfSK9Nifm6N1dwHeiLhbuj_NhsmdhDAhnipQeK8bZDTNiDFaVLlyPT61ZEvUTyWbkOHZps9p-UtRU33jQGv_xv5mWHeDHKCXDQ-MmeKDLhHb1RY_8y7gHSEb7jMZaOihgw8_aEumZMW_xCKJc5urC7CZasgOAoBGolEBbmST4hSzPTg',
  contactMapArnutovce:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBlJGOtx3qzC1wy1fRNRE-oMXxfgYXOHrkGctIZE8CVseTls-UyfbsSx_2w_oHQ6U0Ph5duMptPFO6gWrk5F6RbpLVNFUwnDcOnAAWIqFmsTHQGHHy1InE8hcftawiLnq2jW9B6zwBIdqZMkDAg-9QBk_17wIt-rSy4rZWOpZnZDo29pV0nukoYoZp36UJze3WL_7qan2C7iSrOKm5DdiV3wvObYxGO8kG2AxN1VY0',
  aboutTelescope:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA02z7MelyshDrxyC3yIirU7TdMr2kznDvZfliuNy2Dmfd0Hs6w-1ryXzDKymrsHeRDSgGidbWLU6c1fgIdNkaWir4P8T875YDEfuIEP-19lYhnC_1KnyNUvKfj2-kK_LvUJfNSgKCOqOThnXuc6b1rRqIDEbBxqogHGhiD436Q265xNqJISoQTlrvJ-LeVV3X4IqRVh4m4wgajTh9RNRI2R4m-f5_mce5-pbDemdY',
  aboutMilkyWay:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ3Fm5Uwt5dm7CspDDcvONsR0Jatc7rSx6vCVoyCIsXPE7-0pOMRtSXCwWvKX9IuZV7ziQhp8df4x4Niu4v9HbLMP5LK8HEtPiTIszYJjzcuv1FsKQ4Al-DgsEQtGCuQcf3fBr2cRtgwh70UrCo6aHvEWQcAu0OSqL3-KLWWGVvkNrMczARuKvVkqDtE6oSDrSrdZulfhfjZxM5BQC5yKufxVKIpvTTubFDSnmw8E',
  programHero: '/src/assets/images/program_hero_1796327634248.jpg',
  programSolar: '/src/assets/images/program_solar_1796327633999.jpg',
  programNight: '/src/assets/images/program_night_1796327634701.jpg',
  programVip: '/src/assets/images/program_vip_1796327634621.jpg',
  bookingHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA1GlQ_MkLSwd-Y-35w8j5hiF6hOOGFUenJGAH5IgxR8hmYTgvvH2yOAziNiQLJPnC2LG1mdbXfdePGjj1UgL2VjbucBBq6d30grsM-GTct7YQrD2ilbzVG9vssy_dO_2EErFHLOGCvQeapu27W1CzgRARwuZiX_wFLLtzfYZpN-qLXtkcZDIi5CLUgBH3jsc5Dq_LRZZj8ebZtJixzo1p_UyxwBoN69ry_zFx84Kk',
  bookingYard:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCe-ZtLv8EeZVtk9PX4SSB9VbpRa85p904cwewZnBKX8OBo6uWy-ZV46RmRTJBGVnY-k9sXwMI5qXirm3-a2yJUrCdYUXGB84A0UFPaOqHe7m7Ju3md1Hc1Weuhlr2p5RCJMsb6t_fZESg-l-DW5cyLZgy8T4dt7ZBZHL4Lv6WJlnqVt-dhBkxR3w62my__hqpQ3Xno8uPooHPSVT6m6gCCkm7v9-bZ-A7xRbbDg2Q',
  techHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3i2L_d3TaohPt2w0ic-gpaLiuEeXShQmQRkUbTl0mA3a_F6TyphHvjJh7jZ9Aef65ftmzsS4ls9CxSSw7iIpIJ9f_JIApJf1Ff8oqrsYAb1rZfWmowP5qSWs6mdKRugDHScDislMEXsPGNzO5RjRVZeUk_6tJWNpuWXGiJmX3rAg7Uplljj2VLhYT2nziOMRk6XIKlOMN0qeKndpiEF_hDRRplg6qjVtXO8GA1yU',
  techStudio:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDFK9sOcC3-wHlZatq3LX-4UaMEv9sDBvnD_fwZEJrxj7bENMwJkNpwS2y8ykwjML0HC2JVAUEiPZubHmDjcL9y1aFInqulFdD2nkbM6JdPd7JqpZ4Bae_I1M6C-p9mjOgrDd8hkp8XAkF6Eyy3HUyVqaZjct7d93KGE4LfiebHT8HaxgTJLwc4MASTwW6SEcpYPBfHhJWq6aUUbypboZn8-heA7f5LR4zojOXRlmc',
  techEyepieces:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD5-G-IB9K7i2Mya5wEqg_nvmK4DRCdqTlzJe7kyEFErFOOhx-NHlpVa68uzAlb9uJmaUJuM7WWZm7K4pdSljegrkSdaX92Ym-2ScZbxkiEMKY0oy-J_maG4xmVpGhTV6nW5CrNCQqwW49dHTBbp3GmjKniP-say_awS2EIL5Z9s9RiVl-YPq9ceZD8MJr_K1r5z1TQ42jbD75DhNCSW0hcSz10-BIFgqkbrRZo9YI',
  techSolarFilter:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDrBbz8JaHuRde_s-dYX5yHuStdaJzFV0b048TFWAlw1hFzl8tOAMF91UQQ1PHTucONRCsfqCqq063CXWlYc0M5OQAXSIWg5vvJhbasfK2mJwCGVpyz3bQKnRy5CvI5mGFNlpYrvEAzmlwhmKn1_V032UKlfT-SMzDs0lYBrVtPN58SKl3Po0yxeYBY2e-0BVtTosH9Pnv9JZRqlOgw_krDuB5muR-UhHRKgirbFTU',
  techLedFinder:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHXReNTs-yGEpcYWmQTq7w2UvG_L3-SrgOg7oVsFmMhiQnbuy9U7w4R3utaCMbM0VmSNXkn7bb9BzQXF2Qj7qs_ApHSpPM1p5GuSgFO8mFDa5RVZsNHx1J0Yc6ehHptFEs6LAFoSIj9vpeT2gyUZ9HvzEPXA7K-oQs5ZeCxNjDz3tQcmuZd4jCCEDHzZfLZOSXEOZJYGRHzN_tZF0UhFyTCAjz8OQozSXZPA9EpAo',
  encSun:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuApJosY7SV-Gb0t293TuVVA0AuFyajYPFDsYyCy7Oh-r-VUxr7Szqv4sCWNP-QMHGfDcJgBlpT1mDGG2nTFbhvOr-ycA_xB4qlthsy6ZI7VyclSgud04XRTZG7Qupjlp3bbftm45d38CVwh_LCf7A2BYiGJoy9uECpK1WPj4bDfJ0SjuFKRcV7Hi47Pe-x7y3Cz6rY0mKwhLWyRJNtRCSy422pJEJ0SH4-aAdqe_3I',
  encPlanets:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCuNOmfKWwfZ-I5rrPph0XsKZLG8yDImXwFisCFTqWJHFQfYF7R-Lu3u2GbNIIdsVMfcBQcLHeFgsB-4Z0P2dywFslV18zYFozCYwHCevdvm6zTb8J1xGiLysk8CofrpzMRy7bIzz2CtfeUQkNEscubZfApvGMDm0PuDKMJ0uUNxhszo_JeurE7StxBLDQo59MAbKg3xCXDCo3OqAoHU7Gdgym2PdqsZN3OUmo4cBk',
  encMoons:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAYcX2U22L34c0ayzfzpNOuzDDOAdviQ9B0vwEVw06_A9CjK4d7p4RCsforSDHFm0TK4mF3dzPzYDWZ2iPd1A7ZhQO7j4J8lRuWgNINpN8RaszS2-3xn6mlbQssKht-LYniELHe-MvJ5nn7Hgoc8hPm6MCPv25GzLSHDBS6VDhxYUctqn9q6QoCXt7lc3gqwKewYdTgGt7lxCcHf-zZESxAxFIh-Yo0tcEphBi14dU',
  encDwarfPlanets:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBIF97qPf7zuWsNWG5_dUL9k_yHkDWP8M_3_97IpwoOl9KhwPfiKh8IAQpXbngt1k6rExzMf0UGjts9wVjzWIgIBPmZf-Ia6SQV1ops0JKmWMYmorHXlBe7U5WAprWGVdvZAbCKWKnFlZJhU_VLJ96DxlwDtppdz1x7-PjP98ovW5Dzt4I97IhLTlw2rbINGtQcHmx4drpwBKQTcM86bLLS_cq_A4WEYDL4ZHqe55o',
  encComets:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDoZHQDPWkwbFg9ldFvIl1vGCv0nY_M7KGu8dXB9BJdIP7L9ljkIgXXFfGPhb_sxWzu_QySP0KoEEVYGZUgmCEXXvOqxbpRCczypPTfNm6wQHtO3ZLrcr_XR5U6Pz-KejDqknp8NEpiFp9h95389JPCeD299cuv9xnc7lXfJaz7alX5JtrIcOja-_rEKQ1n0G3r5e1z4vO4quJprZ_-NuBK-thQg72KUDPr9VapC40',
  encMeteors:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuANCsyz7BCz3Sf8eYvG6MxBQxsSs9WhkpIIEGw_rqF-aEgRKvkpkGxsGfsvU4OoLJTKXPbLIT-yQY_zGo4HDaAOsWFJA8SR0RZ47DMMtbfOzRuyA50yl6pq695lgUISB6u8ppjPWDsU5GppIfnExNDRD4EK9CgMmBLsbyMm-Nz368KRXCR66xgGNJArp89COqKbHSRUwtcsv9eKzMq38rQ0uV9W0PCTPUV-2uX4gQw',
  encStars:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqQDE83x30o37SRNwnwnf0fGENwSZZ3EY9ZSBC1nSF3YE1_t-lzDx4fmYXt6zft6qToOT06Dq6aEKGpXSG91_Dc219brEZMDdhAveJ_dLNO9H5eo3aLkJxLlcF-FWxRQWdKYs_PRKIy1kp77L_G_XodsCBLpkD2wxoGenPCOwuokGoQgypj5LphTyxHdaq5qJ4qmKzg7QksFq9dWLPNdLPbcxuEbkKpZ0twDB7Foqi',
  encNebulae:
    'https://lh3.googleusercontent.com/aida/ALJJyrAPI_-lD3725-EDqEXHDWJUr3tmQTTS7b2o5AgzQw62OpOQrkfXN_rFyTz3WXLz27U8X5_wTgoSwG9L585O-avN5__MbWC4h-ZId3JpP_l33l6Sp4FklpLsWRrZjs3aAdv2je0lzW2NG-vLPDISbNvCVZzEV-30OJ01_OhUzZWFS1zioBHkEhGEyBpA3_2X9UQd3_rJM4IrNq7UDWs8WW1u_mDt3dHMrmLY_ma8Oqo',
  encPhenomena:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCiohtskJOyJjsQj2QO1HS_6d3MlJrML5n98CPNrA37OMWVgcttFfKoLRCeJMdr9L7cTYtAlHbpYM3InlkWZNJSWcY8y8Ow_ZwyGFqia_5pSYVBPWQmfbHN0A2P0V0Bzr2bNCMLYwuDmvFOJB64hr0KY2XOB2xUNoX03uPQA9c0gylN11YlxtAQ54nHKRP1074KM2Waf4rTfG3NCqmNSQthaq-B08EQrZjMyZByJvk',
  encMissions:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCt_o1I_Lnvvg6w9ZeeJfiy6QJ8VSfZZPShy4N6CQq1WLF5EdW3WiZYLRSvCzvV2CX0XgyrWcfwoUNOA0rfx06kzIDw6PzZIFN1Gmvn_LjBGxAConVbcziMR1mVBk7mhLM9pGnJuQ3THM1Ti6bwuX2L1ERM-dy_vdmJJ5q5xo4cfTNDqjpPmPb3ku1yDTykdPDo1ZxBYCPUHr41FO0s8wLo-XD80vw3VK1FMolZ6Mw',
  encGlossary:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCNP106wYDwjUgfaNZxBEvMNEmHkscVXjpc6Xx-B8DkTn3PSMEF-3Xytq0MMyBL8m81ywKsdO1CbgTuyn4nHPZlk-CTZ0e1TLybNDh89eWHs6KWzkJqscyGwqrrzvheSKGkUZdhfR1Cvo2RreopIYqONLN2DNoWvp0sc6MiQPiAO9YJlBsKZnVqp2dXWx0pBBzenGNadXFQwVpXJ3yAWczxNjbFX30Si5y5YxtLlnE',
  encHistory:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBnTtkdszeSxoMl7s6cVATJAa3XqPBRByn3g2dPRkwnhxbyfRci6ojD5XWYkEr5ycfUYH_mPFroNtZ6bwWvNgjK2CgRxmLdy51g4N2JBbNDqTgst7N-yqNVQBVzrrLG_DvLUJ7rRNLxqefOlifIkRKECZsDSIUnyIBHPxTZit-fWnRbJVfS3_HZGoQKbzwlMybW4WLZGIM9y-K0WHLtiKE3ZckXeP04JXGYD5WRJCk',
} as const;

export interface GalleryItem {
  id: string;
  category: 'hmloviny' | 'planety' | 'mesiac' | 'hviezdokopy';
  catLabel: string;
  title: string;
  subtitle: string;
  desc: string;
  distance: string;
  visibility: string;
  honest: string;
  note: string;
  image: string;
  colSpan: string;
  heightClass: string;
  horizontal?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'm42',
    category: 'hmloviny',
    catLabel: 'Hmloviny',
    title: 'M42 · Veľká hmlovina v Orióne',
    subtitle: 'Ilustračná snímka · Hlboký vesmír',
    desc: 'Najjasnejšia emisná hmlovina na zimnej oblohe a oblasť aktívnej tvorby nových hviezd. Cez náš ďalekohľad Bresser Spica 130/650 ju vidíme ako jemný striebristý obláčik obklopujúci štvoricu hviezd Trapéz.',
    distance: '1 344 svetelných rokov',
    visibility: 'Zima · Juh',
    honest: 'Ilustračná snímka',
    note: 'M42 · VEĽKÁ HMLOVINA V ORIÓNE / ILUSTRAČNÁ SNÍMKA, NIE Z ARNUTOVIEC',
    image: IMAGES.orionHubble,
    colSpan: 'lg:col-span-7',
    heightClass: 'h-80',
  },
  {
    id: 'mesiac',
    category: 'mesiac',
    catLabel: 'Mesiac',
    title: 'Mesiac · Krátery a mesačné moria',
    subtitle: 'Ilustračná snímka · Povrch Mesiaca',
    desc: 'Detailný pohľad na terminátor Mesiaca, kde šikmé slnečné lúče vrhajú dlhé tiene do kráterov Tycho a Copernicus. Jeden z najvďačnejších objektov pre prvé pozorovanie na našom dvore.',
    distance: '384 400 km',
    visibility: 'Celoročne',
    honest: 'Ilustračná snímka',
    note: 'MESIAC · KRÁTERY A MESAČNÉ MORIA / ILUSTRAČNÁ SNÍMKA',
    image: IMAGES.moonTerminator,
    colSpan: 'lg:col-span-5',
    heightClass: 'h-80',
  },
  {
    id: 'saturn',
    category: 'planety',
    catLabel: 'Planéty',
    title: 'Saturn · Prstence plynného obra',
    subtitle: 'Ilustračná snímka · Slnečná sústava',
    desc: 'Moment, keď návštevník prvýkrát uvidí Saturnove prstence na vlastné oči, patrí k najkrajším zážitkom v Arnutovciach. Aj v menšom teleskope je prstenec jasne oddelený od kotúčika planéty.',
    distance: '1,4 miliardy km',
    visibility: 'Leto – Jeseň',
    honest: 'Ilustračná snímka',
    note: 'SATURN · PRSTENCE PLYNNÉHO OBRA / ILUSTRAČNÁ SNÍMKA',
    image: IMAGES.saturnWiki,
    colSpan: 'lg:col-span-4',
    heightClass: 'h-72',
  },
  {
    id: 'plejady',
    category: 'hviezdokopy',
    catLabel: 'Hviezdokopy',
    title: 'Plejády (M45) · Sedem sestier',
    subtitle: 'Ilustračná snímka · Otvorená hviezdokopa',
    desc: 'Otvorená hviezdokopa v súhvezdí Býka, ktorú voľným okom vidíme ako malý zhluk siedmich hviezd. V ďalekohľade sa rozžiaria desiatky modrobielych mladých hviezd.',
    distance: '444 svetelných rokov',
    visibility: 'Jeseň – Zima',
    honest: 'Ilustračná snímka',
    note: 'M45 · PLEJÁDY (SEDEM SESTIER) / ILUSTRAČNÁ SNÍMKA',
    image: IMAGES.pleiadesWiki,
    colSpan: 'lg:col-span-4',
    heightClass: 'h-72',
  },
  {
    id: 'jupiter',
    category: 'planety',
    catLabel: 'Planéty',
    title: 'Jupiter · Oblačné pásy a mesiace',
    subtitle: 'Ilustračná snímka · Slnečná sústava',
    desc: 'Najväčšia planéta slnečnej sústavy. Spolu s Jupiterom pravidelne sledujeme aj štyri Galileove mesiace – Io, Európu, Ganymedes a Kallisto, ktoré každý večer menia svoju polohu.',
    distance: '778 miliónov km',
    visibility: 'Jeseň – Zima',
    honest: 'Ilustračná snímka',
    note: 'JUPITER · OBLAČNÉ PÁSY A MESIACE / ILUSTRAČNÁ SNÍMKA',
    image: IMAGES.jupiterHubble,
    colSpan: 'lg:col-span-4',
    heightClass: 'h-72',
  },
  {
    id: 'mliecna-draha',
    category: 'hmloviny',
    catLabel: 'Hmloviny',
    title: 'Mliečna dráha · Letná obloha nad Spišom',
    subtitle: 'Ilustračná snímka · Širokouhlý pohľad',
    desc: 'Počas jasných letných nocí mimo pouličného osvetlenia sa nad Arnutovcami klenie pás našej domovskej galaxie. Ideálny čas na pozorovanie bez ďalekohľadu aj s triédrom.',
    distance: '26 000 svetelných rokov (jadro)',
    visibility: 'Leto',
    honest: 'Ilustračná snímka',
    note: 'MLIEČNA DRÁHA · LETNÁ OBLOHA / ILUSTRAČNÁ SNÍMKA',
    image: IMAGES.milkyWaySpis,
    colSpan: 'lg:col-span-12',
    heightClass: 'h-72 lg:h-80',
    horizontal: true,
  },
];

export interface SkyObjectCard {
  id: string;
  category: 'planets' | 'deepsky';
  badge: string;
  badgeTone: 'primary' | 'tertiary' | 'secondary';
  title: string;
  timeWindow: string;
  desc: string;
  eyepiece: string;
  targetPath: SkySubSection;
  image: string;
}

export const SKY_TONIGHT_OBJECTS: SkyObjectCard[] = [
  {
    id: 'moon',
    category: 'planets',
    badge: 'Planéty a Mesiac',
    badgeTone: 'primary',
    title: 'Mesiac',
    timeWindow: '19:15 – 23:40',
    desc: 'Náš prirodzený satelit. Dnes večer vyniknú tieňové reliéfy kráterov pozdĺž terminátora a morské oblasti.',
    eyepiece: 'Okulár 10 mm (65×)',
    targetPath: 'planety-mesiac',
    image: IMAGES.moonCrescent,
  },
  {
    id: 'jupiter',
    category: 'planets',
    badge: 'Planéta · -2.4 mag',
    badgeTone: 'primary',
    title: 'Jupiter',
    timeWindow: '20:00 – 01:30',
    desc: 'Plynný obor s výraznými oblačnými pásmi a sústavou štyroch veľkých Galileových mesiacov viditeľných v jednej línii.',
    eyepiece: 'Okulár 10 mm + 3× Barlow (195×)',
    targetPath: 'planety-mesiac',
    image: IMAGES.jupiterMoons,
  },
  {
    id: 'm42',
    category: 'deepsky',
    badge: 'Hmlovina · M42',
    badgeTone: 'tertiary',
    title: 'Veľká hmlovina v Orióne',
    timeWindow: '20:30 – 00:45',
    desc: 'Oblasť tvorby hviezd v súhvezdí Orión. V 130 mm zrkadle krásne rozoznáte štyri hviezdy Trapézu a jemné závoje plynu.',
    eyepiece: 'Okulár 25 mm (26×)',
    targetPath: 'galaxie-hmloviny',
    image: IMAGES.skyTonightHero,
  },
  {
    id: 'm45',
    category: 'deepsky',
    badge: 'Hviezdokopa · M45',
    badgeTone: 'secondary',
    title: 'Plejády',
    timeWindow: '19:45 – 01:15',
    desc: 'Otvorená hviezdokopa v súhvezdí Býka. Najlepšie vynikne pri širokom zornom poli s najmenším zväčšením.',
    eyepiece: 'Okulár 25 mm (26×)',
    targetPath: 'hviezdokopy',
    image: IMAGES.pleiadesSky,
  },
  {
    id: 'saturn',
    category: 'planets',
    badge: 'Planéta · +0.9 mag',
    badgeTone: 'primary',
    title: 'Saturn',
    timeWindow: '19:15 – 21:10',
    desc: 'Plynný obor s výraznými prstencami, ktoré možno pozorovať hneď po zotmení nízko nad juhozápadným obzorom.',
    eyepiece: 'Okulár 10 mm + 3× Barlow (195×)',
    targetPath: 'planety-mesiac',
    image: IMAGES.saturnSky,
  },
];

export interface SkyHubSection {
  id: SkySubSection;
  title: string;
  subtitle: string;
  icon: string;
  tone: 'primary' | 'tertiary' | 'secondary';
  summary: string;
  highlights: { name: string; detail: string; eyepiece: string }[];
}

export const SKY_HUB_SECTIONS: SkyHubSection[] = [
  {
    id: 'objekty',
    title: 'Objekty',
    subtitle: 'Prehľad všetkých cieľov na oblohe',
    icon: 'auto_awesome',
    tone: 'primary',
    summary:
      'Kompletný zoznam cieľov vhodných pre amatérsky reflektor Bresser Spica 130/650 EQ3 z nášho dvora v Arnutovciach.',
    highlights: [
      { name: 'Mesiac (Terminátor)', detail: 'Krátery Tycho, Copernicus a pohorie Apeniny', eyepiece: '10 mm (65×)' },
      { name: 'Jupiter a 4 mesiace', detail: 'Oblačné pásy a tanec Io, Europy, Ganymeda a Kallisto', eyepiece: '4 mm / 10 mm (65–162×)' },
      { name: 'M42 Hmlovina v Orióne', detail: 'Najjasnejšia difúzna hmlovina zimnej oblohy', eyepiece: '20 mm (32,5×)' },
    ],
  },
  {
    id: 'planety-mesiac',
    title: 'Planéty a Mesiac',
    subtitle: 'Jupiter, Saturn, krátery a fázy',
    icon: 'public',
    tone: 'primary',
    summary:
      'Najjasnejšie objekty slnečnej sústavy, ktoré spoľahlivo odolávajú aj miernemu svetelnému znečisteniu a prinášajú okamžitý efekt úžasu.',
    highlights: [
      { name: 'Mesiac (Luna)', detail: 'Krátery, mesačné moria a ostré tiene pozdĺž terminátora podľa aktuálnej fázy.', eyepiece: '10 mm (65×)' },
      { name: 'Jupiter · -2.4 mag', detail: 'Viditeľný vysoko nad južným obzorom od 20:00 do 01:30.', eyepiece: '10 mm + 3× Barlow (195×)' },
      { name: 'Saturn · +0.9 mag', detail: 'Prstence sú pozorovateľné hneď po zotmení nad juhozápadom.', eyepiece: '4 mm (162,5×)' },
    ],
  },
  {
    id: 'slnko',
    title: 'Slnko',
    subtitle: 'Slnečné škvrny a bezpečný filter',
    icon: 'wb_sunny',
    tone: 'tertiary',
    summary:
      'Naša najbližšia hviezda sa pozoruje výhradne cez certifikovanú slnečnú fóliu Baader AstroSolar umiestnenú na prednom otvore tubusu.',
    highlights: [
      { name: 'Aktívne slnečné škvrny', detail: 'Chladnejšie oblasti v fotosfére s temnou umbrou a penumbrou.', eyepiece: '20 mm + Solar filter' },
      { name: 'Fakulové polia', detail: 'Jasnejšie oblasti na okraji slnečného disku v okolí škvŕn.', eyepiece: '10 mm + Solar filter' },
      { name: 'Bezpečnosť na prvom mieste', detail: 'Hľadáčik vždy zakrytý krytkou; nikdy nepozeráme bez filtra.', eyepiece: 'Piatok – Sobota 13:00 – 15:00' },
    ],
  },
  {
    id: 'hviezdy-suhvezdia',
    title: 'Hviezdy a súhvezdia',
    subtitle: 'Orión, Býk a orientácia na oblohe',
    icon: 'star',
    tone: 'secondary',
    summary:
      'Orientácia na nočnej oblohe je základom každého večera. Od Veľkého voza po zimný šesťuholník s Oriónom a Síriom.',
    highlights: [
      { name: 'Súhvezdie Orión', detail: 'Betelgeuze (červený nadobor), Rigel (modrobiely obor) a trojhviezdny pás.', eyepiece: 'Voľným okom / 20 mm' },
      { name: 'Albireo (β Cygni)', detail: 'Ikonická farebná dvojhviezda — zlatistá a zafírovo modrá zložka.', eyepiece: '10 mm (65×)' },
      { name: 'Mizar a Alcor', detail: 'Dvojitý systém v oji Veľkého voza viditeľný aj v malom zväčšení.', eyepiece: '20 mm (32,5×)' },
    ],
  },
  {
    id: 'galaxie-hmloviny',
    title: 'Galaxie a hmloviny',
    subtitle: 'Hlboký vesmír vrátane M42 a M31',
    icon: 'cyclone',
    tone: 'primary',
    summary:
      'Objekty vzdialené stovky až milióny svetelných rokov. V 130 mm zrkadle sa ukážu ako jemné striebristé závoje svetla.',
    highlights: [
      { name: 'M42 · Veľká hmlovina v Orióne', detail: 'Štvorica mladých hviezd Trapézu ponorená v žiariacom oblaku plynu.', eyepiece: '20 mm (32,5×)' },
      { name: 'M31 · Galaxia v Andromede', detail: 'Najvzdialenejší objekt viditeľný voľným okom, 2,5 milióna ly od nás.', eyepiece: '20 mm (32,5×)' },
      { name: 'M57 · Prstencová hmlovina v Lýre', detail: 'Pozostatok umierajúcej hviezdy pripomínajúci drobný dymový krúžok.', eyepiece: '10 mm (65×)' },
    ],
  },
  {
    id: 'hviezdokopy',
    title: 'Hviezdokopy',
    subtitle: 'Plejády M45 a guľové kopy',
    icon: 'grain',
    tone: 'secondary',
    summary:
      'Stovky hviezd zviazaných gravitáciou. Otvorené hviezdokopy vyniknú v širokom zornom poli, guľové pôsobia ako trblietavé hviezdne klbká.',
    highlights: [
      { name: 'M45 · Plejády (Sedem sestier)', detail: 'Modrobiele mladé hviezdy v súhvezdí Býka.', eyepiece: '20 mm (32,5×)' },
      { name: 'Dvojitá hviezdokopa v Perzeovi', detail: 'NGC 869 a NGC 884 — dve bohaté kopy v jednom zornom poli.', eyepiece: '20 mm (32,5×)' },
      { name: 'M13 · Veľká guľová kopa v Herkulovi', detail: 'Vyše 300 000 starých hviezd zoskupených do jasnej gule.', eyepiece: '10 mm (65×)' },
    ],
  },
  {
    id: 'komety-asteroidy',
    title: 'Kométy a asteroidy',
    subtitle: 'Aktuálne prelety a jasnosti',
    icon: 'rocket_launch',
    tone: 'tertiary',
    summary:
      'Ľadoví pútnici a kamenné pozostatky ranej slnečnej sústavy. Keď sa na oblohe objaví jasnejšia kométa, sledujeme ju z dvora pravidelne.',
    highlights: [
      { name: '4 Vesta & 1 Ceres', detail: 'Najjasnejšie telesá hlavného pásu asteroidov v opozícii ako drobné pohybujúce sa hviezdičky.', eyepiece: '20 mm (32,5×)' },
      { name: 'Sezónne kométy', detail: 'Aktuálne sledovanie komét do +10 mag pri tmavej oblohe mimo obce.', eyepiece: '20 mm (32,5×)' },
      { name: 'Prelety ISS', detail: 'Jasné prelety Medzinárodnej vesmírnej stanice nad Spišom sledujeme voľným okom.', eyepiece: 'Voľným okom' },
    ],
  },
  {
    id: 'astronomicke-ukazy',
    title: 'Astronomické úkazy',
    subtitle: 'Konjunkcie, roje a zatmenia',
    icon: 'flare',
    tone: 'primary',
    summary:
      'Meteorické roje, blízke stretnutia Mesiaca s planétami a vzácne zatmenia, ktoré stoja za pozornosť aj bez ďalekohľadu.',
    highlights: [
      { name: 'Geminidy (December)', detail: 'Jeden z najbohatších meteorických rojov roka s pomalými, jasnými meteormi.', eyepiece: 'Voľným okom' },
      { name: 'Konjunkcia Mesiaca a Jupitera', detail: 'Tesné zdanlivé priblíženie na večernej oblohe nad juhom.', eyepiece: 'Voľným okom / 20 mm' },
      { name: 'Perzeidy (August)', detail: 'Letné pozorovania na lúke za obcou s desiatkami padajúcich hviezd za hodinu.', eyepiece: 'Ležadlo + voľným okom' },
    ],
  },
];

export interface ChapterDetail {
  id: number;
  number: string;
  category: 'slnecna-sustava' | 'hlboky-vesmir' | 'javy-a-veda' | 'historia-a-pojmy';
  categoryLabel: string;
  countLabel: string;
  title: string;
  desc: string;
  keywords: string;
  image: string;
  longIntro: string;
  keyObjects: { name: string; distance: string; note: string }[];
  telescopeTip: string;
}

export const ENCYCLOPEDIA_CHAPTERS: ChapterDetail[] = [
  {
    id: 1,
    number: '01',
    category: 'slnecna-sustava',
    categoryLabel: 'Slnečná sústava',
    countLabel: '8 objektov',
    title: 'Slnko',
    desc: 'Naša najbližšia hviezda, jej fotosféra, slnečné škvrny, protuberancie a bezpečné pozorovanie cez H-alfa filtre.',
    keywords: 'slnko hviezda koróna slnečné škvrny erupcie fúzia',
    image: IMAGES.encSun,
    longIntro:
      'Slnko tvorí 99,86 % hmotnosti celej slnečnej sústavy. V Arnutovciach ho pozorujeme výhradne v sobotu popoludní cez certifikovanú fóliu Baader AstroSolar.',
    keyObjects: [
      { name: 'Fotosféra', distance: '149,6 mil. km', note: 'Viditeľný povrch s teplotou približne 5 500 °C.' },
      { name: 'Slnečné škvrny', distance: '1 AU', note: 'Chladnejšie oblasti intenzívneho magnetického poľa.' },
      { name: 'Granulácia', distance: '1 AU', note: 'Konvekčné bunky plazmy pripomínajúce zrnká ryže.' },
    ],
    telescopeTip: 'Vždy používajte certifikovaný slnečný filter na prednom otvore tubusu a zakryte hľadáčik.',
  },
  {
    id: 2,
    number: '02',
    category: 'slnecna-sustava',
    categoryLabel: 'Slnečná sústava',
    countLabel: '8 objektov',
    title: 'Planéty',
    desc: 'Od skalnatého Merkúra po plynné obry Jupiter a Saturn. Kedy sú v opozícii a čo na nich uvidíte v okulári.',
    keywords: 'planéty merkúr venuša zem mars jupiter saturn urán neptún',
    image: IMAGES.encPlanets,
    longIntro:
      'Planéty putujú po ekliptike na pozadí zvieratníkových súhvezdí. V našom 130 mm reflektore patria medzi najpútavejšie ciele večerných pozorovaní.',
    keyObjects: [
      { name: 'Jupiter', distance: '778 mil. km', note: 'Viditeľné dva hlavné rovníkové pásy a štyri Galileove mesiace.' },
      { name: 'Saturn', distance: '1,4 mld. km', note: 'Jasný prstenec oddelený od kotúčika a najväčší mesiac Titan.' },
      { name: 'Venuša', distance: '108 mil. km', note: 'Výrazné fázy podobné Mesiacu počas večerného alebo ranného zobrazenia.' },
    ],
    telescopeTip: 'Pre planéty použite 10 mm alebo 4 mm okulár po tom, čo sa zrkadlo ďalekohľadu prispôsobí vonkajšej teplote.',
  },
  {
    id: 3,
    number: '03',
    category: 'slnecna-sustava',
    categoryLabel: 'Slnečná sústava',
    countLabel: '19 objektov',
    title: 'Mesiace',
    desc: 'Náš Mesiac v detailoch kráterov a morí, ale aj ľadové svety Europy, Titanu či sopečné Io okolo Jupitera.',
    keywords: 'mesiace mesiac kráter europa titan io ganymedes enceladus',
    image: IMAGES.encMoons,
    longIntro:
      'Okrem nášho Mesiaca dokážeme na dvore v Arnutovciach pravidelne sledovať aj najväčšie mesiace Jupitera a Saturnov Titan.',
    keyObjects: [
      { name: 'Mesiac (Zem)', distance: '384 400 km', note: 'Najlepšie pozorovaný v prvej a poslednej štvrti pozdĺž terminátora.' },
      { name: 'Galileove mesiace', distance: '628 mil. km', note: 'Io, Európa, Ganymedes a Kallisto menia polohu z hodiny na hodinu.' },
      { name: 'Titan', distance: '1,2 mld. km', note: 'Jediný mesiac s hustou atmosférou, viditeľný ako oranžová bodka pri Saturne.' },
    ],
    telescopeTip: 'Pri splne je Mesiac veľmi jasný — najostrejšie tiene uvidíte medzi 4. a 10. dňom lunárneho cyklu.',
  },
  {
    id: 4,
    number: '04',
    category: 'slnecna-sustava',
    categoryLabel: 'Slnečná sústava',
    countLabel: '6 objektov',
    title: 'Trpasličie planéty',
    desc: 'Pluto, Ceres, Eris a ďalšie tiché svety na okraji slnečnej sústavy, ktoré prepísali definíciu planét.',
    keywords: 'trpasličie planéty pluto ceres eris makemake haumea kuiperov pás',
    image: IMAGES.encDwarfPlanets,
    longIntro:
      'Medzinárodná astronomická únia uznáva päť hlavných trpasličích planét. Najjasnejšou a v našom teleskope dosiahnuteľnou je Ceres v páse asteroidov.',
    keyObjects: [
      { name: '1 Ceres', distance: '414 mil. km', note: 'Najväčšie teleso hlavného pásu asteroidov, dosiahnuteľné ako slabá hviezdička.' },
      { name: 'Pluto', distance: '5,9 mld. km', note: 'Ľadový svet Kuiperovho pásu so srdcovitou nížinou Tombaugh Regio.' },
      { name: 'Eris', distance: '10,1 mld. km', note: 'Hmotnostne takmer dvojča Pluta v hlbokom vonkajšom páse.' },
    ],
    telescopeTip: 'Ceres možno sledovať podľa hviezdnej mapy porovnaním jej posunu počas dvoch po sebe idúcich nocí.',
  },
  {
    id: 5,
    number: '05',
    category: 'slnecna-sustava',
    categoryLabel: 'Slnečná sústava',
    countLabel: '14 objektov',
    title: 'Asteroidy a kométy',
    desc: 'Kamenné pozostatky zrodu sústavy a ľadoví pútnici s jasnými chvostmi, ktorí občas zavítajú na našu oblohu.',
    keywords: 'asteroidy kométy halley neowise vesta chvost ľad',
    image: IMAGES.encComets,
    longIntro:
      'Malé telesá slnečnej sústavy uchovávajú materiál starý 4,6 miliardy rokov. Kométy pri priblížení k Slnku vytvárajú prachový aj iónový chvost.',
    keyObjects: [
      { name: '4 Vesta', distance: '353 mil. km', note: 'Najjasnejší asteroid oblohy, občas na hranici viditeľnosti voľným okom.' },
      { name: 'Halleyho kométa', distance: 'Periodická (76 r.)', note: 'Najznámejšia periodická kométa, najbližší návrat v roku 2061.' },
      { name: 'Kométy z Oortovho oblaku', distance: 'Nepravidelné', note: 'Nečakané návštevníčky, ktoré vyžadujú široké zorné pole.' },
    ],
    telescopeTip: 'Pre kométy vždy začnite 20 mm okulárom (32,5×), aby ste zachytili celú komu aj náznak chvosta.',
  },
  {
    id: 6,
    number: '06',
    category: 'javy-a-veda',
    categoryLabel: 'Javy & Veda',
    countLabel: '11 objektov',
    title: 'Meteoroidy a meteority',
    desc: 'Padajúce hviezdy, meteorické roje Perzeidy či Geminidy a vzácne kamene, ktoré dopadli až na zemský povrch.',
    keywords: 'meteoroidy meteority meteory perzeidy geminidy bolid padajúca hviezda',
    image: IMAGES.encMeteors,
    longIntro:
      'Keď drobná prachová častica vletí do atmosféry rýchlosťou desiatok kilometrov za sekundu, zohreje vzduch a vytvorí svetelnú stopu — meteor.',
    keyObjects: [
      { name: 'Perzeidy (August)', distance: 'Materská kométa 109P/Swift-Tuttle', note: 'Až 60–100 meteorov za hodinu za jasných augustových nocí.' },
      { name: 'Geminidy (December)', distance: 'Asteroid 3200 Phaethon', note: 'Najspoľahlivejší zimný roj s jasnými, pomalšími meteormi.' },
      { name: 'Bolidy', distance: 'Zemská atmosféra', note: 'Mimoriadne jasné meteory jasnejšie ako planéta Venuša.' },
    ],
    telescopeTip: 'Meteorické roje sa najlepšie pozorujú bez ďalekohľadu — len teplá deka, termoska a čo najširší výhľad na oblohu.',
  },
  {
    id: 7,
    number: '07',
    category: 'hlboky-vesmir',
    categoryLabel: 'Hlboký vesmír',
    countLabel: '26 objektov',
    title: 'Hviezdy',
    desc: 'Životný cyklus hviezd od modrých obrov po biele trpaslíky, farebné dvojhviezdy a najjasnejšie stálice oblohy.',
    keywords: 'hviezdy sírius betelgeuze polárka dvojhviezdy červený obor biely trpaslík',
    image: IMAGES.encStars,
    longIntro:
      'Farba hviezdy prezrádza jej povrchovú teplotu: modrobiele hviezdy ako Rigel majú vyše 11 000 K, oranžovo-červený Betelgeuze len okolo 3 500 K.',
    keyObjects: [
      { name: 'Sírius (α Canis Majoris)', distance: '8,6 sv. roka', note: 'Najjasnejšia hviezda nočnej oblohy s výraznou iskrou nízko nad juhom.' },
      { name: 'Albireo (β Cygni)', distance: '430 sv. rokov', note: 'Jedna z najkrajších farebných dvojhviezd pre amatérsky teleskop.' },
      { name: 'Polárka (α Ursae Minoris)', distance: '433 sv. rokov', note: 'Smerový bod pre ustavenie našej paralaktickej montáže EQ3.' },
    ],
    telescopeTip: 'Všimnite si jemné farebné kontrasty dvojhviezd ako Albireo alebo γ Andromedae pri zväčšení 65×.',
  },
  {
    id: 8,
    number: '08',
    category: 'hlboky-vesmir',
    categoryLabel: 'Hlboký vesmír',
    countLabel: '32 objektov',
    title: 'Galaxie a hmloviny',
    desc: 'Hmlovina v Orióne, galaxia v Andromede a vzdialené ostrovy hviezd, ktoré zachytávame dlhou expozíciou.',
    keywords: 'galaxie hmloviny orion m42 andromeda m31 mliečna dráha messier',
    image: IMAGES.encNebulae,
    longIntro:
      'Objekty Messierovho katalógu sú najlepšími cieľmi pre nočné pozorovanie mimo mesta. Naše oči ich vidia v odtieňoch striebristej sivej, no s jemnou štruktúrou.',
    keyObjects: [
      { name: 'M42 · Veľká hmlovina v Orióne', distance: '1 344 sv. rokov', note: 'Hviezdna pôrodnica viditeľná aj v malom triédri.' },
      { name: 'M31 · Galaxia v Andromede', distance: '2,54 mil. sv. rokov', note: 'Náš najbližší veľký špirálový sused viditeľný na jesennej oblohe.' },
      { name: 'M57 · Prstencová hmlovina', distance: '2 570 sv. rokov', note: 'Planetárna hmlovina v súhvezdí Lýra.' },
    ],
    telescopeTip: 'Použite techniku bočného videnia (pozerajte mierne vedľa objektu), tyčinky v oku zachytia slabé hmloviny oveľa citlivejšie.',
  },
  {
    id: 9,
    number: '09',
    category: 'javy-a-veda',
    categoryLabel: 'Javy & Veda',
    countLabel: '15 objektov',
    title: 'Astronomické javy',
    desc: 'Zatmenia Slnka a Mesiaca, vzácne konjunkcie planét, prechody cez slnečný disk aj polárne žiary.',
    keywords: 'astronomické javy zatmenie mesiaca zatmenie slnka konjunkcia polárna žiara',
    image: IMAGES.encPhenomena,
    longIntro:
      'Nebeská mechanika prináša pravidelné aj vzácne úkazy. Od mesačných zatmení, keď Mesiac nadobudne medeno-červený odtieň, až po vzácne silné polárne žiary nad Spišom.',
    keyObjects: [
      { name: 'Úplné zatmenie Mesiaca', distance: 'Zemský tieň', note: 'Zem vrhá tieň na Mesiac, atmosféra láme červené svetlo.' },
      { name: 'Konjunkcie planét', distance: 'Zdanlivé priblíženie', note: 'Dve planéty alebo Mesiac a planéta v jednom zornom poli okulára.' },
      { name: 'Polárna žiara (Aurora)', distance: '100–300 km výška', note: 'Pri silných geomagnetických búrkach viditeľná nízko nad severným obzorom.' },
    ],
    telescopeTip: 'Zatmenie Mesiaca sa najkrajšie sleduje v najmenšom zväčšení (20 mm), aby sa celý kotúč zmestil do zorného poľa.',
  },
  {
    id: 10,
    number: '10',
    category: 'javy-a-veda',
    categoryLabel: 'Javy & Veda',
    countLabel: '12 objektov',
    title: 'Vesmírne misie',
    desc: 'Sondy Voyager, ďalekohľady Hubble a James Webb či návrat na Mesiac – príbehy strojov, ktoré rozširujú náš obzor.',
    keywords: 'vesmírne misie webb hubble voyager apollo artemis sonda',
    image: IMAGES.encMissions,
    longIntro:
      'To, čo vidíme na dvore ako drobný bod svetla, skúmajú zblízka robotické sondy a vesmírne teleskopy na obežnej dráhe či v bode L2.',
    keyObjects: [
      { name: 'James Webb (JWST)', distance: '1,5 mil. km (L2)', note: 'Infračervený pohľad do prvých galaxií a atmosfér exoplanét.' },
      { name: 'Voyager 1 a 2', distance: '> 20 mld. km', note: 'Jediné ľudské sondy v medzihviezdnom priestore od roku 1977.' },
      { name: 'Program Artemis', distance: '384 400 km', note: 'Súčasný návrat ľudstva k Mesiacu a jeho južnému pólu.' },
    ],
    telescopeTip: 'Počas večerných pozorovaní často sledujeme aj prelet Medzinárodnej vesmírnej stanice (ISS) nad Tatrami a Spišom.',
  },
  {
    id: 11,
    number: '11',
    category: 'historia-a-pojmy',
    categoryLabel: 'História & Pojmy',
    countLabel: '24 pojmov',
    title: 'Astronomický slovník',
    desc: 'Čo znamená magnitúda, svetelný rok, ekliptika či Bortleova stupnica? Vysvetlené ľudsky a bez zložitej matematiky.',
    keywords: 'astronomický slovník pojmy magnitúda svetelný rok parsec ekliptika zenit',
    image: IMAGES.encGlossary,
    longIntro:
      'Základné pojmy amatérskej astronómie, s ktorými sa stretnete pri plánovaní pozorovania alebo čítaní máp oblohy.',
    keyObjects: [
      { name: 'Magnitúda (mag)', distance: 'Stupnica jasnosti', note: 'Čím menšie (alebo zápornejšie) číslo, tým je objekt na oblohe jasnejší.' },
      { name: 'Bortleova stupnica', distance: '1 – 9', note: 'Hodnotí tmavosť oblohy. Arnutovce patria do triedy 4 (vidiecka obloha).' },
      { name: 'Seeing', distance: 'Stabilita vzduchu', note: 'Miera chvenia atmosféry — kľúčová pre ostrý pohľad na planéty.' },
    ],
    telescopeTip: 'Pri slabom seeingu sa obraz planét vlní ako nad rozhorúčeným asfaltom; vtedy radšej zvoľte nižšie zväčšenie (10 mm).',
  },
  {
    id: 12,
    number: '12',
    category: 'historia-a-pojmy',
    categoryLabel: 'História & Pojmy',
    countLabel: '9 míľnikov',
    title: 'Astronomické objavy a dejiny',
    desc: 'Od prvého Galileovho ďalekohľadu až po objavy exoplanét. Ako sa menil náš pohľad na miesto človeka vo vesmíre.',
    keywords: 'dejiny objavy galileo kopernik kepler hubble história',
    image: IMAGES.encHistory,
    longIntro:
      'V roku 1609 namieril Galileo Galilei na oblohu jednoduchý ďalekohľad s 30 mm šošovkou. Náš 130 mm reflektor má viac než 18-násobne väčšiu zbernú plochu.',
    keyObjects: [
      { name: '1610 · Galileove objavy', distance: 'Padova, Taliansko', note: 'Krátery na Mesiaci, štyri mesiace Jupitera a fázy Venuše.' },
      { name: '1668 · Newtonov reflektor', distance: 'Cambridge, Anglicko', note: 'Princíp zrkadlového ďalekohľadu, ktorý dodnes používame v Arnutovciach.' },
      { name: '1995 · Prvá exoplanéta', distance: '51 Pegasi b', note: 'Začiatok éry objavovania svetov okolo iných hviezd.' },
    ],
    telescopeTip: 'Keď sa pozriete na Jupiterove mesiace naším ďalekohľadom, pozeráte sa na rovnaký zázrak, ktorý v roku 1610 zmenil dejiny vedy.',
  },
];

export const CALENDAR_EVENTS = [
  {
    date: '14. december 2026',
    title: 'Maximum meteorického roja Geminidy',
    type: 'Meteorický roj',
    window: '22:00 – 04:00',
    note: 'Až 80–120 meteorov za hodinu pri priaznivej oblačnosti a nízkom svite Mesiaca.',
  },
  {
    date: '19. december 2026',
    title: 'Prvá štvrť Mesiaca · Ostré tiene kráterov',
    type: 'Lunárny úkaz',
    window: '17:30 – 22:30',
    note: 'Ideálne večerné podmienky pre pozorovanie pohoria Apeniny a krátera Plato v 10 mm okulári.',
  },
  {
    date: '10. január 2027',
    title: 'Opozícia Jupitera v súhvezdí Blížencov',
    type: 'Planéty',
    window: '19:00 – 04:30',
    note: 'Planéta najbližšie k Zemi, jasnosť -2,7 mag, výborná viditeľnosť Veľkej červenej škvrny.',
  },
  {
    date: '22. január 2027',
    title: 'Zimný maratón hmloviny M42 a Plejád',
    type: 'Hlboký vesmír',
    window: '20:00 – 01:00',
    note: 'Bezmesačná noc s maximálnym kontrastom pre hmloviny a otvorené hviezdokopy.',
  },
];

export const OBSERVATION_SPOTS = [
  {
    name: 'Lúka pred domom (Arnutovce)',
    bortle: 'Bortle 4 · 515 m n. m.',
    horizon: 'Dobrý výhľad na juh smerom k lesom Slovenského raja',
    desc: 'Naše bezbariérové domovské stanovište na lúke pred domom s prívodom elektriny, teplým mätovým čajom a zázemím.',
  },
  {
    name: 'Vyšný kraj Arnutoviec',
    bortle: 'Bortle 4 · 535 m n. m.',
    horizon: 'Otvorený výhľad nad celým obzorom',
    desc: 'Pokojný vyšný kraj obce Arnutovce vhodný na letné meteorické roje Perzeidy a širokouhlé zábery.',
  },
  {
    name: 'Dolný kraj Arnutoviec',
    bortle: 'Bortle 4 · 522 m n. m.',
    horizon: 'Tmavý južný obzor mimo lámp',
    desc: 'Krátka pešia prechádzka na dolný kraj Arnutoviec pre nerušené pozorovanie hmlovín a Mliečnej dráhy.',
  },
];

export const NAV_ITEMS: { id: MainPageId; label: string }[] = [
  { id: 'domov', label: 'Domov' },
  { id: 'aktualne-na-oblohe', label: 'Aktuálne' },
  { id: 'pozorovanie-astrofotografia', label: 'Pozorovanie' },
  { id: 'komunita', label: 'Komunita' },
  { id: 'o-nas', label: 'O nás' },
  { id: 'program', label: 'Program' },
  { id: 'technika', label: 'Technika' },
  { id: 'galeria', label: 'Galéria' },
  { id: 'encyklopedia', label: 'Encyklopédia' },
  { id: 'kontakt', label: 'Kontakt' },
];

export const PROGRAMS_LIST: {
  id: ProgramId;
  code: string;
  schedule: string;
  badge: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  durationOrCapacity: string;
  maxVisitors: number;
  defaultSlot: string;
  bookingNote: string;
  image: string;
  specs: { label: string; value: string; accent?: boolean }[];
  ctaLabel: string;
  footnote: string;
}[] = [
  {
    id: 'Naša najbližšia hviezda',
    code: '01 / PIATOK – SOBOTA · 13:00 – 15:00',
    schedule: 'PIATOK – SOBOTA · 13:00 – 15:00',
    badge: 'Denný program',
    title: 'Naša najbližšia hviezda',
    shortDesc: 'Bezpečné pozorovanie Slnka cez určený slnečný filter. Denný program pre zvedavých.',
    longDesc:
      'Bezpečné pozorovanie Slnka cez určený slnečný filter (iba v piatok a v sobotu). Denný program pre zvedavých, ktorí chcú vidieť slnečné škvrny a granuláciu na vlastné oči.',
    durationOrCapacity: 'Max 6 osôb',
    maxVisitors: 6,
    defaultSlot: '13:00 – 15:00',
    bookingNote: 'Piatok – Sobota · Denné pozorovanie',
    image: IMAGES.programSolar,
    specs: [
      { label: 'Trvanie', value: '60 – 90 min' },
      { label: 'Bezpečnosť', value: 'Certifikovaný filter', accent: true },
      { label: 'Vhodné pre', value: 'Rodiny a deti' },
    ],
    ctaLabel: 'Rezervovať denný termín',
    footnote: 'Iba piatok a sobota · Za jasna',
  },
  {
    id: 'Keď sa zotmie',
    code: '02 / PIATOK – SOBOTA',
    schedule: 'PIATOK – SOBOTA',
    badge: 'Večerné pozorovanie',
    title: 'Keď sa zotmie',
    shortDesc: 'Mesiac, planéty aj vzdialené objekty podľa aktuálnej oblohy. Najviac šesť návštevníkov.',
    longDesc:
      'Mesiac, planéty aj vzdialené objekty podľa aktuálnej oblohy (iba v piatok a v sobotu). Najviac šesť návštevníkov, aby mal každý dosť času pri okulári a priestor na otázky.',
    durationOrCapacity: 'Max 6 osôb',
    maxVisitors: 6,
    defaultSlot: '20:30 – 22:30',
    bookingNote: 'Piatok – Sobota · Večerné pozorovanie',
    image: IMAGES.programNight,
    specs: [
      { label: 'Kapacita', value: 'Max. 6 osôb', accent: true },
      { label: 'Ciele', value: 'Mesiac, planéty, DSO' },
      { label: 'Začiatok', value: 'Po zotmení' },
    ],
    ctaLabel: 'Rezervovať večerný termín',
    footnote: 'Iba piatok a sobota · Bortle 4',
  },
  {
    id: 'Súkromný vesmír',
    code: '03 / PIATOK – SOBOTA · LEN VY DVAJA',
    schedule: 'PIATOK – SOBOTA · LEN VY DVAJA',
    badge: 'VIP · Individuálne',
    title: 'Súkromný vesmír',
    shortDesc: 'Komorné VIP pozorovanie pre dvoch v piatok alebo v sobotu podľa dohody.',
    longDesc:
      'Komorné VIP pozorovanie pre dvoch v piatok alebo v sobotu s individuálne dohodnutým časom. Celý ďalekohľad, výber objektov aj tempo večera patria iba vám.',
    durationOrCapacity: 'Presne 2 osoby',
    maxVisitors: 2,
    defaultSlot: 'Individuálne (po zotmení)',
    bookingNote: 'Piatok – Sobota · VIP termín',
    image: IMAGES.programVip,
    specs: [
      { label: 'Kapacita', value: 'Presne 2 osoby', accent: true },
      { label: 'Termín', value: 'Iba piatok a sobota' },
      { label: 'Atmosféra', value: 'Úplné súkromie' },
    ],
    ctaLabel: 'Dohodnúť súkromný termín',
    footnote: 'Iba piatok a sobota · Pre dvoch',
  },
];

export interface WeatherNumericSnapshot {
  tempC: number;
  dewPointC: number;
  cloudsPct: number;
  precipProbPct: number;
  precipMm: number;
  humidityPct: number;
  windMs: number;
  windDirDeg: number;
  pressureHpa: number;
  visibilityKm: number;
}

export interface HourlyWeatherPoint {
  timeIso: string;
  hourLabel: string;
  dayLabel: string;
  tempC: number;
  dewPointC: number;
  cloudsPct: number;
  precipProbPct: number;
  precipMm: number;
  humidityPct: number;
  windMs: number;
  windDirDeg: number;
  windDirCompass: string;
  pressureHpa: number;
  visibilityKm: number;
}

export interface DailyWeatherPoint {
  dateYmd: string;
  dayNameSk: string;
  tempMaxC: number;
  tempMinC: number;
  precipSumMm: number;
  precipProbMaxPct: number;
  windMsMax: number;
  windDirDegDominant: number;
  windDirCompass: string;
  nightScore: number;
  nightRatingSk: string;
  moonPhaseNameSk: string;
  moonIllumPct: number;
}

export interface SeeingModelInfo {
  pickeringScale: number; // 1 to 10
  fwhmArcsec: number; // e.g. 1.5
  ratingSk: string;
  descriptionSk: string;
  sourceDisclaimer: string;
}

export interface TransparencyModelInfo {
  ratingSk: string;
  visibilityKm: number;
  descriptionSk: string;
  sourceDisclaimer: string;
}

export interface WeatherState {
  temperature: string;
  dewPoint: string;
  clouds: string;
  precipitationProb: string;
  precipitationMm: string;
  humidity: string;
  wind: string;
  windDirection: string;
  windDirectionDeg: number | null;
  pressure: string;
  visibility: string;
  statusLabel: string;
  isGood: boolean;
  sourceNote: string;
  loading: boolean;
  isFallback: boolean;
  isStale: boolean;
  lastUpdated: string | null;
  lastUpdatedIso: string | null;
  error?: string;
  raw?: WeatherNumericSnapshot;
  hourly: HourlyWeatherPoint[];
  daily: DailyWeatherPoint[];
  seeing?: SeeingModelInfo;
  transparency?: TransparencyModelInfo;
}

export const DEFAULT_WEATHER: WeatherState = {
  temperature: '—',
  dewPoint: '—',
  clouds: '—',
  precipitationProb: '—',
  precipitationMm: '—',
  humidity: '—',
  wind: '—',
  windDirection: '—',
  windDirectionDeg: null,
  pressure: '—',
  visibility: '—',
  statusLabel: 'Meranie nedostupné',
  isGood: false,
  sourceNote:
    'Meteorologická predpoveď Open-Meteo pre Arnutovce (48,99° N, 20,53° E · Europe/Bratislava) zatiaľ nie je dostupná.',
  loading: false,
  isFallback: true,
  isStale: false,
  lastUpdated: null,
  lastUpdatedIso: null,
  hourly: [],
  daily: [],
};

export function useScrollTopOnMount() {
  const [mounted] = useState(true);
  return mounted;
}
