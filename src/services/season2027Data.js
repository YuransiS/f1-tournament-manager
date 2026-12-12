import { CALENDAR_2027_1 } from '../data/calendar2027.js';
import {
  DEFAULT_TEAMS,
  DEFAULT_DRIVERS,
  DEFAULT_POINTS_MAP
} from './initialData.js';

const ACTIVE_RETURNING_IDS_2027_1 = new Set([
  'drv-1', 'drv-5', 'drv-6', 'drv-7', 'drv-8', 'drv-9',
  'drv-11', 'drv-12', 'drv-13', 'drv-15', 'drv-16', 'drv-17',
  'drv-18', 'drv-19', 'drv-20', 'drv-21', 'drv-22', 'drv-23'
]);

// Official confirmed driver line-up for Season 2027-1
export const DEFAULT_DRIVERS_2027_1 = [
  ...DEFAULT_DRIVERS.filter((d) => ACTIVE_RETURNING_IDS_2027_1.has(d.id)).map((d) => {
    if (d.id === 'drv-6') {
      return {
        ...d,
        teamId: 'williams',
        driverNumber: 67,
        isAi: false,
        avatar: '/portraits/kolya_williams_nobg.png',
        avatarFullWithBg: '/portraits/kolya_williams_nobg.png',
        avatarFullNoBg: '/portraits/kolya_williams_nobg.png'
      };
    }
    if (d.id === 'drv-17') {
      return {
        ...d,
        teamId: 'williams',
        driverNumber: 88,
        isAi: false,
        avatar: '/portraits/denya_williams_nobg.png',
        avatarFullWithBg: '/portraits/denya_williams_nobg.png',
        avatarFullNoBg: '/portraits/denya_williams_nobg.png'
      };
    }
    if (d.id === 'drv-1') {
      return {
        ...d,
        teamId: 'aston-martin',
        driverNumber: 69,
        isAi: false,
        avatar: '/portraits/yura_aston_nobg.png',
        avatarFullWithBg: '/portraits/yura_aston_standing.jpg',
        avatarFullNoBg: '/portraits/yura_aston_standing_nobg.png'
      };
    }
    if (d.id === 'drv-11') {
      return {
        ...d,
        teamId: 'aston-martin',
        driverNumber: 95,
        isAi: false,
        avatar: '/portraits/sashko_aston_nobg.png',
        avatarFullWithBg: '/portraits/sashko_aston_standing.jpg',
        avatarFullNoBg: '/portraits/sashko_aston_standing_nobg.png'
      };
    }
    if (d.id === 'drv-23') {
      return { ...d, teamId: 'ferrari', driverNumber: 5, isAi: false };
    }
    if (d.id === 'drv-16') {
      return { ...d, teamId: 'ferrari', isAi: true };
    }
    if (d.id === 'drv-18') {
      return { ...d, teamId: 'red-bull', isAi: true };
    }
    if (d.id === 'drv-15') {
      return { ...d, teamId: 'red-bull', isAi: true };
    }
    return d;
  }),
  {
    id: 'drv-25',
    name: 'Lewis HAMILTON',
    country: 'GB',
    flag: '🇬🇧',
    driverNumber: 44,
    teamId: 'mercedes',
    isAi: true,
    avatar: '/portraits/hamilton_mercedes.webp',
    avatarFullWithBg: '/portraits/standing/hamilton.webp',
    avatarFullNoBg: '/portraits/standing/hamilton.webp'
  },
  {
    id: 'drv-26',
    name: 'George RUSSELL',
    country: 'GB',
    flag: '🇬🇧',
    driverNumber: 63,
    teamId: 'mercedes',
    isAi: true,
    avatar: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png',
    avatarFullWithBg: '/portraits/standing/russell.webp',
    avatarFullNoBg: '/portraits/standing/russell.webp'
  }
];

const AUSTRIA_SPRINT_2027_RESULTS = [
  { driverId: 'drv-6', grid: 3, stops: 0, bestLap: '1:11.413', totalTime: '15:10.541', penaltySeconds: 0, penaltyLabel: '🏆 Победа в спринте! Дебютный триумф за Williams (+12.7с)', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 7, stops: 0, bestLap: '1:13.387', totalTime: '+12.722', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Mercedes (P2)', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 8, stops: 0, bestLap: '1:14.467', totalTime: '+13.577', penaltySeconds: 0, penaltyLabel: '🥉 Подиум AlphaTauri (P3)', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 6, stops: 0, bestLap: '1:14.453', totalTime: '+14.385', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 9, stops: 0, bestLap: '1:13.802', totalTime: '+14.846', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 1, stops: 0, bestLap: '1:13.249', totalTime: '+16.370', penaltySeconds: 0, penaltyLabel: '⚡ Поул в спринт-квалификации (P1 → P6)', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 11, stops: 0, bestLap: '1:13.928', totalTime: '+16.976', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 4, stops: 0, bestLap: '1:12.617', totalTime: '+17.067', penaltySeconds: 0, penaltyLabel: 'Дебютное очко за Aston Martin (P8)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 0, bestLap: '1:13.712', totalTime: '+18.203', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 15, stops: 0, bestLap: '1:12.981', totalTime: '+20.032', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 10, stops: 0, bestLap: '1:14.161', totalTime: '+20.819', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 16, stops: 0, bestLap: '1:13.144', totalTime: '+22.196', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 19, stops: 0, bestLap: '1:13.633', totalTime: '+24.591', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 17, stops: 0, bestLap: '1:13.217', totalTime: '+24.930', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 20, stops: 0, bestLap: '1:13.851', totalTime: '+26.162', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 18, stops: 0, bestLap: '1:13.237', totalTime: '+26.370', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 2, stops: 0, bestLap: '1:13.600', totalTime: '+28.841', penaltySeconds: 0, penaltyLabel: 'Старт P2 → P17', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 13, stops: 1, bestLap: '1:12.508', totalTime: '+29.880', penaltySeconds: 0, penaltyLabel: '1 пит-стоп в спринте', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 14, stops: 1, bestLap: '1:13.565', totalTime: '+34.330', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 5, stops: 0, bestLap: '1:14.973', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const AUSTRIA_RACE_2027_RESULTS = [
  { driverId: 'drv-11', grid: 5, stops: 1, bestLap: '1:08.079', totalTime: '43:32.963', penaltySeconds: 0, penaltyLabel: '🏆 Победа! Первый триумф Aston Martin в сезоне 2027-1!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 15, stops: 1, bestLap: '1:08.284', totalTime: '+1.512', penaltySeconds: 0, penaltyLabel: '🥈 Потрясающий прорыв P15 → P2 за Ferrari!', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 2, stops: 1, bestLap: '1:08.896', totalTime: '+21.600', penaltySeconds: 0, penaltyLabel: '🥉 Подиум AlphaTauri (P3)', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 8, stops: 1, bestLap: '1:09.013', totalTime: '+22.051', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 11, stops: 1, bestLap: '1:09.085', totalTime: '+30.842', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 20, stops: 1, bestLap: '1:08.420', totalTime: '+36.956', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P20 → P6 (+14 позиций) за Williams!', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 13, stops: 1, bestLap: '1:09.229', totalTime: '+38.157', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 4, stops: 1, bestLap: '1:09.063', totalTime: '+38.999', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 19, stops: 1, bestLap: '1:09.243', totalTime: '+39.250', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 18, stops: 1, bestLap: '1:09.379', totalTime: '+40.946', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 16, stops: 1, bestLap: '1:09.653', totalTime: '+41.268', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 9, stops: 1, bestLap: '1:09.505', totalTime: '+41.508', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 10, stops: 1, bestLap: '1:09.568', totalTime: '+41.861', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 6, stops: 1, bestLap: '1:08.915', totalTime: '+42.197', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 7, stops: 2, bestLap: '1:07.035', totalTime: '+43.872', penaltySeconds: 0, penaltyLabel: '⚡ Fastest Lap (1:07.035, вне топ-10 — без бонуса)', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 14, stops: 1, bestLap: '1:09.573', totalTime: '+47.462', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 12, stops: 1, bestLap: '1:09.608', totalTime: '+47.827', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 17, stops: 1, bestLap: '1:09.397', totalTime: '+48.595', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 3, stops: 1, bestLap: '1:08.372', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-6', grid: 1, stops: 0, bestLap: '1:08.075', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход с поула (DNF)', status: 'DNF' }
];

const HUNGARY_RACE_2027_RESULTS = [
  { driverId: 'drv-11', grid: 3, stops: 2, qualiTime: '1:17.299', qualiGap: '+0.195', bestLap: '1:19.634', totalTime: '52:25.596', penaltySeconds: 0, penaltyLabel: '🏆 Победа + Fastest Lap (1:19.634)! Вторая победа Сашка подряд!', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 5, stops: 1, qualiTime: '1:18.332', qualiGap: '+1.228', bestLap: '1:20.743', totalTime: '+7.635', penaltySeconds: 0, penaltyLabel: '🥈 Первый подиум Дениса за Williams (стратегия 1 пит-стопа)!', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 1, stops: 2, qualiTime: '1:17.104', qualiGap: '-', bestLap: '1:19.798', totalTime: '+7.995', penaltySeconds: 0, penaltyLabel: '🥉 Подиум с поула — двойной подиум Aston Martin!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 2, stops: 2, qualiTime: '1:17.259', qualiGap: '+0.155', bestLap: '1:20.342', totalTime: '+8.517', penaltySeconds: 0, penaltyLabel: 'P4 в плотной борьбе за подиум (Ferrari)', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 6, stops: 2, qualiTime: '1:18.732', qualiGap: '+1.628', bestLap: '1:21.239', totalTime: '+26.400', penaltySeconds: 5, penaltyLabel: '⚠️ Штраф x1 (+5 secs.)', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 8, stops: 2, qualiTime: '1:18.344', qualiGap: '+1.240', bestLap: '1:21.188', totalTime: '+29.904', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 9, stops: 2, qualiTime: '1:18.366', qualiGap: '+1.262', bestLap: '1:20.942', totalTime: '+34.602', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 4, stops: 3, qualiTime: '1:17.895', qualiGap: '+0.791', bestLap: '1:19.996', totalTime: '+1:17.835', penaltySeconds: 0, penaltyLabel: '3 пит-стопа • P8 для Williams Racing', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 7, stops: 2, qualiTime: '1:18.308', qualiGap: '+1.204', bestLap: '1:21.816', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 20, stops: 2, qualiTime: '1:18.827', qualiGap: '+1.723', bestLap: '1:20.974', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P20 → P10 (+10 позиций) — очко для AlphaTauri!', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 16, stops: 2, qualiTime: '1:18.513', qualiGap: '+1.409', bestLap: '1:20.965', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 17, stops: 2, qualiTime: '1:18.663', qualiGap: '+1.559', bestLap: '1:21.288', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 19, stops: 2, qualiTime: '1:18.385', qualiGap: '+1.281', bestLap: '1:21.545', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 12, stops: 2, qualiTime: '1:18.832', qualiGap: '+1.728', bestLap: '1:21.822', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 10, stops: 2, qualiTime: '1:18.424', qualiGap: '+1.320', bestLap: '1:21.910', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 11, stops: 2, qualiTime: '1:18.463', qualiGap: '+1.359', bestLap: '1:22.045', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 13, stops: 2, qualiTime: '1:18.498', qualiGap: '+1.394', bestLap: '1:22.180', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 14, stops: 2, qualiTime: '1:18.536', qualiGap: '+1.432', bestLap: '1:22.310', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 15, stops: 2, qualiTime: '1:18.624', qualiGap: '+1.520', bestLap: '1:22.490', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 18, stops: 2, qualiTime: '1:18.706', qualiGap: '+1.602', bestLap: '1:22.640', totalTime: '+2 Laps', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' }
];

const FRANCE_RACE_2027_RESULTS = [
  { driverId: 'drv-1', grid: 1, stops: 1, bestLap: '1:33.732', totalTime: '45:27.129', penaltySeconds: 0, penaltyLabel: '🏆 Победа с поула + Fastest Lap! Первый триумф Юры в сезоне!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 3, stops: 1, bestLap: '1:34.038', totalTime: '+3.410', penaltySeconds: 0, penaltyLabel: '🥈 Второй подиум подряд за Ferrari!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 2, stops: 2, bestLap: '1:34.677', totalTime: '+8.150', penaltySeconds: 3, penaltyLabel: '🥉 Двойной подиум Aston Martin (P3) • ⚠️ Штраф +3 сек', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 4, stops: 2, bestLap: '1:35.341', totalTime: '+12.840', penaltySeconds: 0, penaltyLabel: 'P4 за Williams Racing!', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 5, stops: 1, bestLap: '1:35.315', totalTime: '+15.620', penaltySeconds: 0, penaltyLabel: 'Топ-5 для Williams Racing', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 9, stops: 1, bestLap: '1:35.268', totalTime: '+22.584', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 11, stops: 1, bestLap: '1:35.272', totalTime: '+23.298', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 8, stops: 1, bestLap: '1:35.683', totalTime: '+24.592', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 15, stops: 1, bestLap: '1:35.721', totalTime: '+25.035', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 6, stops: 1, bestLap: '1:35.718', totalTime: '+25.529', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 13, stops: 1, bestLap: '1:35.758', totalTime: '+25.944', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 16, stops: 1, bestLap: '1:35.932', totalTime: '+28.886', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 17, stops: 1, bestLap: '1:35.955', totalTime: '+34.344', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 19, stops: 1, bestLap: '1:35.741', totalTime: '+34.973', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 10, stops: 1, bestLap: '1:35.810', totalTime: '+36.210', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 14, stops: 1, bestLap: '1:35.990', totalTime: '+38.450', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 1, bestLap: '1:36.020', totalTime: '+40.120', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 20, stops: 1, bestLap: '1:35.890', totalTime: '+42.780', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 18, stops: 1, bestLap: '1:36.138', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-25', grid: 7, stops: 1, bestLap: '1:35.339', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const MEXICO_RACE_2027_RESULTS = [
  { driverId: 'drv-1', grid: 2, stops: 1, bestLap: '1:20.342', totalTime: '50:02.884', penaltySeconds: 0, penaltyLabel: '🏆 Победа Aston Martin в Мехико (старт P2 → P1)!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 3, stops: 2, bestLap: '1:19.168', totalTime: '+9.007', penaltySeconds: 0, penaltyLabel: '🥈 Дубль Aston Martin + Fastest Lap (1:19.168)!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 1, stops: 1, bestLap: '1:21.160', totalTime: '+18.420', penaltySeconds: 3, penaltyLabel: '🥉 Подиум с поула (Ferrari) • ⚠️ Штраф x1 (+3 secs.)', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 4, stops: 1, bestLap: '1:21.530', totalTime: '+31.772', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 13, stops: 1, bestLap: '1:21.844', totalTime: '+48.031', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P13 → P5 (+8 позиций)!', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 5, stops: 1, bestLap: '1:21.496', totalTime: '+48.631', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 14, stops: 1, bestLap: '1:20.727', totalTime: '+49.114', penaltySeconds: 0, penaltyLabel: 'Двойные очки Alfa Romeo KICK (+7 позиций)', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 18, stops: 1, bestLap: '1:21.235', totalTime: '+49.620', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P18 → P8 (+10 позиций)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 1, bestLap: '1:22.117', totalTime: '+50.733', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 7, stops: 1, bestLap: '1:21.536', totalTime: '+52.068', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 8, stops: 1, bestLap: '1:21.790', totalTime: '+53.855', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 15, stops: 1, bestLap: '1:21.761', totalTime: '+56.336', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 16, stops: 2, bestLap: '1:19.967', totalTime: '+59.736', penaltySeconds: 0, penaltyLabel: '2 пит-стопа • P13 (Williams Racing)', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 11, stops: 1, bestLap: '1:21.233', totalTime: '+1:00.535', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 17, stops: 1, bestLap: '1:21.480', totalTime: '+1:07.770', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 6, stops: 2, bestLap: '1:20.415', totalTime: '+1:07.869', penaltySeconds: 0, penaltyLabel: 'Старт P6 → P16 (2 пит-стопа)', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 10, stops: 1, bestLap: '1:21.548', totalTime: '+1:08.359', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 19, stops: 0, bestLap: '1:22.555', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-13', grid: 9, stops: 0, bestLap: '1:21.707', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-25', grid: 20, stops: 0, bestLap: '1:21.950', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const SAO_PAULO_SPRINT_2027_RESULTS = [
  { driverId: 'drv-1', grid: 1, stops: 0, bestLap: '1:10.592', totalTime: '14:31.554', penaltySeconds: 0, penaltyLabel: '🏆 Победа в спринте с поула (+9.820с)!', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 3, stops: 0, bestLap: '1:11.539', totalTime: '+9.820', penaltySeconds: 0, penaltyLabel: '🥈 Подиум спринта для Williams Racing (P2)', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 4, stops: 0, bestLap: '1:11.191', totalTime: '+10.035', penaltySeconds: 0, penaltyLabel: '🥉 Подиум спринта для Ferrari (P3)', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 2, stops: 0, bestLap: '1:11.581', totalTime: '+10.303', penaltySeconds: 0, penaltyLabel: 'Топ-4 для Aston Martin', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 7, stops: 0, bestLap: '1:12.150', totalTime: '+11.120', penaltySeconds: 0, penaltyLabel: 'Топ-5 для Williams Racing (P5)', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 5, stops: 0, bestLap: '1:12.374', totalTime: '+11.503', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 6, stops: 0, bestLap: '1:12.362', totalTime: '+12.011', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 8, stops: 0, bestLap: '1:12.444', totalTime: '+12.731', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 10, stops: 0, bestLap: '1:12.522', totalTime: '+13.834', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 9, stops: 0, bestLap: '1:12.566', totalTime: '+14.417', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 14, stops: 0, bestLap: '1:12.701', totalTime: '+15.078', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 0, bestLap: '1:12.695', totalTime: '+15.644', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 11, stops: 0, bestLap: '1:12.756', totalTime: '+16.395', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 13, stops: 0, bestLap: '1:12.708', totalTime: '+17.005', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 15, stops: 0, bestLap: '1:12.810', totalTime: '+17.640', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 16, stops: 0, bestLap: '1:12.890', totalTime: '+18.210', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 17, stops: 0, bestLap: '1:12.940', totalTime: '+18.890', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 18, stops: 0, bestLap: '1:13.020', totalTime: '+19.450', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 19, stops: 0, bestLap: '1:13.110', totalTime: '+20.120', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 20, stops: 0, bestLap: '1:13.190', totalTime: '+20.840', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' }
];

const SAO_PAULO_RACE_2027_RESULTS = [
  { driverId: 'drv-6', grid: 2, stops: 2, bestLap: '1:12.060', totalTime: '47:36.115', penaltySeconds: 0, penaltyLabel: '🏆 Первая победа в Гран-при за Williams Racing!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 3, stops: 3, bestLap: '1:11.978', totalTime: '+3.921', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Ferrari (стратегия 3 пит-стопов)!', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 1, stops: 4, bestLap: '1:11.923', totalTime: '+7.486', penaltySeconds: 0, penaltyLabel: '🥉 Подиум с поула после 4 пит-стопов!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 9, stops: 2, bestLap: '1:12.072', totalTime: '+12.135', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P9 → P4 (+5 позиций)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 7, stops: 1, bestLap: '1:12.090', totalTime: '+13.850', penaltySeconds: 0, penaltyLabel: 'Топ-5 и двойные очки Williams Racing (P5)', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 4, stops: 1, bestLap: '1:12.106', totalTime: '+14.796', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 5, stops: 1, bestLap: '1:11.854', totalTime: '+17.792', penaltySeconds: 0, penaltyLabel: '⚡ Fastest Lap (1:11.854, +1 очко)!', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 8, stops: 1, bestLap: '1:12.348', totalTime: '+19.668', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 10, stops: 1, bestLap: '1:12.358', totalTime: '+20.615', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 6, stops: 1, bestLap: '1:12.400', totalTime: '+21.765', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 1, bestLap: '1:12.182', totalTime: '+22.393', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 13, stops: 1, bestLap: '1:13.184', totalTime: '+25.888', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 16, stops: 1, bestLap: '1:12.604', totalTime: '+26.625', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 11, stops: 1, bestLap: '1:12.515', totalTime: '+27.190', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 14, stops: 1, bestLap: '1:12.680', totalTime: '+28.410', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 15, stops: 1, bestLap: '1:12.740', totalTime: '+29.850', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 17, stops: 1, bestLap: '1:12.820', totalTime: '+31.120', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 18, stops: 1, bestLap: '1:12.910', totalTime: '+32.640', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 19, stops: 1, bestLap: '1:13.040', totalTime: '+34.210', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 20, stops: 1, bestLap: '1:13.150', totalTime: '+35.890', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' }
];

const AUSTRALIA_SPRINT_2027_RESULTS = [
  { driverId: 'drv-23', grid: 2, stops: 0, bestLap: '1:21.690', totalTime: '15:17.598', penaltySeconds: 0, penaltyLabel: '🏆 Победа в спринте Мельбурна (Ferrari)!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 4, stops: 0, bestLap: '1:21.357', totalTime: '+0.825', penaltySeconds: 0, penaltyLabel: '🥈 Подиум спринта (Aston Martin, +0.825с)', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 3, stops: 0, bestLap: '1:22.385', totalTime: '+1.824', penaltySeconds: 0, penaltyLabel: '🥉 Подиум спринта (Williams Racing)', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 7, stops: 0, bestLap: '1:22.113', totalTime: '+2.513', penaltySeconds: 0, penaltyLabel: 'Топ-4 для Alfa Romeo KICK (+3 позиции)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 12, stops: 0, bestLap: '1:22.142', totalTime: '+2.610', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P12 → P5 (+7 позиций, Williams)', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 6, stops: 0, bestLap: '1:22.066', totalTime: '+2.667', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 11, stops: 0, bestLap: '1:22.145', totalTime: '+3.606', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 8, stops: 0, bestLap: '1:22.099', totalTime: '+3.641', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 19, stops: 0, bestLap: '1:21.956', totalTime: '+3.945', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 18, stops: 0, bestLap: '1:22.598', totalTime: '+7.432', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 20, stops: 0, bestLap: '1:22.625', totalTime: '+7.932', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 15, stops: 0, bestLap: '1:22.763', totalTime: '+8.038', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 10, stops: 0, bestLap: '1:22.064', totalTime: '+8.590', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 16, stops: 0, bestLap: '1:21.954', totalTime: '+8.750', penaltySeconds: 5, penaltyLabel: '⚠️ Штраф x1 (+5 secs.)', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 17, stops: 1, bestLap: '1:22.050', totalTime: '+8.878', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 14, stops: 0, bestLap: '1:21.925', totalTime: '+9.266', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 5, stops: 0, bestLap: '1:21.576', totalTime: '+9.850', penaltySeconds: 5, penaltyLabel: '⚠️ Штраф x1 (+5 secs.)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 13, stops: 0, bestLap: '1:21.904', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-1', grid: 1, stops: 0, bestLap: '1:21.565', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход с поула (DNF)', status: 'DNF' },
  { driverId: 'drv-25', grid: 9, stops: 0, bestLap: '1:22.088', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const AUSTRALIA_RACE_2027_RESULTS = [
  { driverId: 'drv-6', grid: 3, stops: 2, bestLap: '1:23.900', totalTime: '45:11.042', penaltySeconds: 0, penaltyLabel: '🏆 Победа + Fastest Lap (1:23.900)! Дубль подиумов Williams!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 2, stops: 2, bestLap: '1:25.405', totalTime: '+2.983', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Aston Martin (P2)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 6, stops: 1, bestLap: '1:28.942', totalTime: '+10.117', penaltySeconds: 0, penaltyLabel: '🥉 Двойной подиум Williams Racing (P3)!', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 5, stops: 1, bestLap: '1:29.216', totalTime: '+10.966', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 7, stops: 1, bestLap: '1:29.502', totalTime: '+11.799', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 14, stops: 1, bestLap: '1:29.417', totalTime: '+15.314', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P14 → P6 (+8 позиций, Haas)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 8, stops: 1, bestLap: '1:29.022', totalTime: '+15.810', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 20, stops: 1, bestLap: '1:29.077', totalTime: '+18.834', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P20 → P8 (+12 позиций, Mercedes)', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 12, stops: 1, bestLap: '1:29.624', totalTime: '+22.624', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 16, stops: 1, bestLap: '1:29.158', totalTime: '+23.000', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 19, stops: 2, bestLap: '1:26.129', totalTime: '+24.930', penaltySeconds: 0, penaltyLabel: 'Прорыв P19 → P11 (в шаге от очков)', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 15, stops: 1, bestLap: '1:29.509', totalTime: '+27.131', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 9, stops: 2, bestLap: '1:27.339', totalTime: '+27.388', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 11, stops: 1, bestLap: '1:29.980', totalTime: '+30.015', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 17, stops: 2, bestLap: '1:26.724', totalTime: '+32.463', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 10, stops: 2, bestLap: '1:24.567', totalTime: '+36.716', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 18, stops: 1, bestLap: '1:29.909', totalTime: '+37.503', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 1, stops: 1, bestLap: '1:28.612', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход с поула (DNF)', status: 'DNF' },
  { driverId: 'drv-18', grid: 13, stops: 0, bestLap: '1:31.134', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-9', grid: 4, stops: 0, bestLap: '1:30.464', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const USA_SPRINT_2027_RESULTS = [
  { driverId: 'drv-6', grid: 2, stops: 0, bestLap: '1:37.439', totalTime: '17:41.420', penaltySeconds: 0, penaltyLabel: '🏆 Победа в спринте Остина (Williams Racing)!', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 4, stops: 0, bestLap: '1:37.328', totalTime: '+1.065', penaltySeconds: 0, penaltyLabel: '🥈 Подиум спринта (Aston Martin, +1.065с)', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 3, stops: 0, bestLap: '1:37.830', totalTime: '+1.499', penaltySeconds: 0, penaltyLabel: '🥉 Подиум спринта (Ferrari)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 5, stops: 0, bestLap: '1:38.238', totalTime: '+3.186', penaltySeconds: 0, penaltyLabel: 'Топ-4 для Williams Racing (P4)', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 1, stops: 0, bestLap: '1:38.026', totalTime: '+7.459', penaltySeconds: 0, penaltyLabel: 'Топ-5 (Aston Martin)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 6, stops: 0, bestLap: '1:38.338', totalTime: '+7.810', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 7, stops: 0, bestLap: '1:38.671', totalTime: '+8.093', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 9, stops: 0, bestLap: '1:38.709', totalTime: '+8.574', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 11, stops: 0, bestLap: '1:38.920', totalTime: '+9.113', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 13, stops: 0, bestLap: '1:39.279', totalTime: '+9.857', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 15, stops: 0, bestLap: '1:39.226', totalTime: '+10.326', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 17, stops: 0, bestLap: '1:39.289', totalTime: '+10.920', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 19, stops: 0, bestLap: '1:39.314', totalTime: '+11.741', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 14, stops: 0, bestLap: '1:39.301', totalTime: '+12.189', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 16, stops: 0, bestLap: '1:39.386', totalTime: '+12.710', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 18, stops: 0, bestLap: '1:39.538', totalTime: '+13.979', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 8, stops: 0, bestLap: '1:39.387', totalTime: '+15.038', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 10, stops: 0, bestLap: '1:38.850', totalTime: '+15.746', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 20, stops: 0, bestLap: '1:39.418', totalTime: '+19.191', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 12, stops: 0, bestLap: '1:39.202', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const USA_RACE_2027_RESULTS = [
  { driverId: 'drv-23', grid: 3, stops: 1, bestLap: '1:37.621', totalTime: '46:57.142', penaltySeconds: 0, penaltyLabel: '🏆 Победа + Fastest Lap (1:37.621)! Триумф Ferrari в Остине!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 5, stops: 2, bestLap: '1:38.189', totalTime: '+26.263', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Aston Martin (P2)', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 9, stops: 1, bestLap: '1:39.536', totalTime: '+34.520', penaltySeconds: 0, penaltyLabel: '🥉 Сенсационный подиум AlphaTauri (P9 → P3)!', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 2, stops: 1, bestLap: '1:37.662', totalTime: '+38.450', penaltySeconds: 3, penaltyLabel: '⚠️ Штраф x1 (+3 secs.) • P4 (Aston Martin)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 4, stops: 1, bestLap: '1:38.950', totalTime: '+44.050', penaltySeconds: 0, penaltyLabel: 'Топ-5 для Williams Racing (P5)', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 1, stops: 1, bestLap: '1:37.697', totalTime: '+44.188', penaltySeconds: 0, penaltyLabel: 'Старт с поула • P6 (Williams Racing)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 6, stops: 1, bestLap: '1:39.175', totalTime: '+44.623', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 8, stops: 1, bestLap: '1:38.908', totalTime: '+44.912', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 19, stops: 1, bestLap: '1:39.340', totalTime: '+45.208', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P19 → P9 (+10 позиций, Alfa Romeo)', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 20, stops: 1, bestLap: '1:38.905', totalTime: '+45.580', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P20 → P10 (+10 позиций, Mercedes)', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 15, stops: 1, bestLap: '1:39.069', totalTime: '+45.826', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 18, stops: 1, bestLap: '1:40.177', totalTime: '+48.020', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 7, stops: 1, bestLap: '1:39.066', totalTime: '+52.780', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 14, stops: 1, bestLap: '1:40.145', totalTime: '+55.722', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 11, stops: 1, bestLap: '1:40.209', totalTime: '+56.174', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 17, stops: 1, bestLap: '1:39.154', totalTime: '+1:04.892', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 13, stops: 1, bestLap: '1:39.656', totalTime: '+1:14.960', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 16, stops: 2, bestLap: '1:38.057', totalTime: '+1:15.202', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 12, stops: 2, bestLap: '1:38.205', totalTime: '+1:16.239', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 10, stops: 2, bestLap: '1:39.082', totalTime: '+1:19.009', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' }
];

const LAS_VEGAS_RACE_2027_RESULTS = [
  { driverId: 'drv-1', grid: 1, stops: 2, bestLap: '1:36.051', totalTime: '43:01.892', penaltySeconds: 0, penaltyLabel: '🏆 Победа с поула + Fastest Lap (1:36.051)! Дубль Aston Martin!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 3, stops: 2, bestLap: '1:36.242', totalTime: '+4.752', penaltySeconds: 0, penaltyLabel: '🥈 Победный дубль 1-2 Aston Martin (P2)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 6, stops: 2, bestLap: '1:37.174', totalTime: '+9.918', penaltySeconds: 0, penaltyLabel: '🥉 Подиум McLaren (P6 → P3)', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 12, stops: 2, bestLap: '1:36.951', totalTime: '+10.030', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P12 → P4 (+8 позиций, AlphaTauri)', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 2, stops: 2, bestLap: '1:36.743', totalTime: '+13.752', penaltySeconds: 0, penaltyLabel: 'Топ-5 для Williams Racing', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 11, stops: 2, bestLap: '1:37.451', totalTime: '+17.510', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 13, stops: 1, bestLap: '1:38.337', totalTime: '+18.406', penaltySeconds: 0, penaltyLabel: 'Стратегия 1 пит-стопа (+5 позиций)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 16, stops: 2, bestLap: '1:37.398', totalTime: '+21.670', penaltySeconds: 0, penaltyLabel: '⚡ Двойные очки Alfa Romeo (+7 позиций)', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 17, stops: 2, bestLap: '1:37.262', totalTime: '+21.984', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P17 → P9 (+8 позиций, Haas)', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 9, stops: 2, bestLap: '1:37.728', totalTime: '+22.223', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 14, stops: 2, bestLap: '1:36.732', totalTime: '+23.803', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 7, stops: 2, bestLap: '1:36.199', totalTime: '+24.094', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 8, stops: 2, bestLap: '1:37.289', totalTime: '+26.006', penaltySeconds: 10, penaltyLabel: '⚠️ Штраф +10 сек (P6 → P13)', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 20, stops: 2, bestLap: '1:37.124', totalTime: '+34.054', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 18, stops: 1, bestLap: '1:38.176', totalTime: '+43.721', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 10, stops: 3, bestLap: '1:37.825', totalTime: '+51.625', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 4, stops: 3, bestLap: '1:36.402', totalTime: '+1:16.290', penaltySeconds: 0, penaltyLabel: '3 пит-стопа • Старт P4 → P17', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 5, stops: 2, bestLap: '1:36.300', totalTime: '+1:20.400', penaltySeconds: 3, penaltyLabel: '⚠️ Штраф x1 (+3 secs.) • Старт P5 → P18', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 19, stops: 2, bestLap: '1:37.856', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-7', grid: 15, stops: 2, bestLap: '1:36.412', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const SPAIN_SPRINT_2027_RESULTS = [
  { driverId: 'drv-23', grid: 1, stops: 0, bestLap: '1:14.724', totalTime: '13:55.105', penaltySeconds: 0, penaltyLabel: '🏆 Победа в спринте с поула (Ferrari)!', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 4, stops: 0, bestLap: '1:14.431', totalTime: '+1.838', penaltySeconds: 0, penaltyLabel: '🥈 Подиум спринта для Williams Racing (+1.838с)', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 2, stops: 0, bestLap: '1:14.166', totalTime: '+2.733', penaltySeconds: 0, penaltyLabel: '🥉 Двойной подиум Williams в спринте (P3)', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 3, stops: 0, bestLap: '1:14.770', totalTime: '+8.056', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 6, stops: 0, bestLap: '1:15.187', totalTime: '+8.416', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 5, stops: 0, bestLap: '1:15.634', totalTime: '+11.326', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 15, stops: 0, bestLap: '1:15.149', totalTime: '+13.141', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P15 → P7 (+8 позиций, Aston Martin)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 8, stops: 0, bestLap: '1:15.783', totalTime: '+14.732', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 9, stops: 0, bestLap: '1:15.877', totalTime: '+17.416', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 7, stops: 0, bestLap: '1:15.943', totalTime: '+17.963', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 12, stops: 0, bestLap: '1:15.758', totalTime: '+18.287', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 14, stops: 0, bestLap: '1:15.773', totalTime: '+19.515', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 16, stops: 0, bestLap: '1:15.780', totalTime: '+21.917', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 13, stops: 0, bestLap: '1:16.037', totalTime: '+22.706', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 19, stops: 0, bestLap: '1:16.278', totalTime: '+25.625', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 17, stops: 0, bestLap: '1:16.191', totalTime: '+26.021', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 18, stops: 0, bestLap: '1:16.905', totalTime: '+26.394', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 20, stops: 0, bestLap: '1:16.787', totalTime: '+28.361', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 10, stops: 0, bestLap: '1:16.966', totalTime: '+30.283', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 11, stops: 0, bestLap: '1:16.546', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const SPAIN_RACE_2027_RESULTS = [
  { driverId: 'drv-23', grid: 1, stops: 1, bestLap: '1:15.265', totalTime: '42:43.890', penaltySeconds: 0, penaltyLabel: '🏆 Большой шлем в Барселоне: Поул + Победа + FL (1:15.265)!', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 2, stops: 1, bestLap: '1:15.495', totalTime: '+16.508', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Williams Racing (P2)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 5, stops: 1, bestLap: '1:15.823', totalTime: '+17.646', penaltySeconds: 0, penaltyLabel: '🥉 Сенсационный подиум Alfa Romeo KICK (P3)!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 4, stops: 1, bestLap: '1:15.849', totalTime: '+29.169', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 3, stops: 1, bestLap: '1:15.356', totalTime: '+29.755', penaltySeconds: 0, penaltyLabel: 'Топ-5 для Williams Racing', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 8, stops: 1, bestLap: '1:16.423', totalTime: '+30.093', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 6, stops: 1, bestLap: '1:16.095', totalTime: '+30.548', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 9, stops: 1, bestLap: '1:16.519', totalTime: '+33.780', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 19, stops: 1, bestLap: '1:16.218', totalTime: '+35.374', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P19 → P9 (+10 позиций, Mercedes)', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 10, stops: 1, bestLap: '1:16.518', totalTime: '+36.080', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 13, stops: 1, bestLap: '1:16.520', totalTime: '+36.570', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 17, stops: 1, bestLap: '1:16.721', totalTime: '+44.474', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 20, stops: 1, bestLap: '1:16.539', totalTime: '+45.143', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 14, stops: 1, bestLap: '1:16.683', totalTime: '+45.495', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 15, stops: 1, bestLap: '1:16.589', totalTime: '+46.358', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 18, stops: 1, bestLap: '1:16.814', totalTime: '+46.975', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 7, stops: 1, bestLap: '1:15.400', totalTime: '+48.593', penaltySeconds: 0, penaltyLabel: 'Старт P7 → P17', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 12, stops: 1, bestLap: '1:16.704', totalTime: '+56.123', penaltySeconds: 10, penaltyLabel: '⚠️ Штраф +10 сек (P15 → P18)', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 16, stops: 1, bestLap: '1:16.649', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-18', grid: 11, stops: 0, bestLap: '1:17.245', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const BAHRAIN_RACE_2027_RESULTS = [
  { driverId: 'drv-23', grid: 2, stops: 2, bestLap: '1:32.512', totalTime: '50:06.675', penaltySeconds: 0, penaltyLabel: '🏆 Победа + Fastest Lap (1:32.512, 26 очков) для Ferrari!', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 4, stops: 2, bestLap: '1:32.833', totalTime: '+1.445', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Aston Martin (P2, +1.445с)', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 5, stops: 2, bestLap: '1:33.615', totalTime: '+5.730', penaltySeconds: 0, penaltyLabel: '🥉 Подиум Red Bull (P3)', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 7, stops: 2, bestLap: '1:33.874', totalTime: '+9.956', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 10, stops: 2, bestLap: '1:33.595', totalTime: '+11.240', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 15, stops: 1, bestLap: '1:34.758', totalTime: '+11.659', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P15 → P6 (+9 позиций, 1 пит-стоп)', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 8, stops: 1, bestLap: '1:34.852', totalTime: '+12.074', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 12, stops: 1, bestLap: '1:35.142', totalTime: '+12.886', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 6, stops: 2, bestLap: '1:34.492', totalTime: '+13.398', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 18, stops: 2, bestLap: '1:34.076', totalTime: '+14.423', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P18 → P10 (+8 позиций, очко для Haas)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 16, stops: 2, bestLap: '1:34.346', totalTime: '+15.121', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 13, stops: 2, bestLap: '1:35.159', totalTime: '+18.701', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 3, stops: 3, bestLap: '1:33.228', totalTime: '+20.200', penaltySeconds: 8, penaltyLabel: '⚠️ Штраф x2 (+8 secs.) • 3 пит-стопа (P3 → P13)', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 17, stops: 2, bestLap: '1:34.894', totalTime: '+21.782', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 14, stops: 2, bestLap: '1:33.955', totalTime: '+22.188', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 11, stops: 2, bestLap: '1:34.188', totalTime: '+22.435', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 9, stops: 3, bestLap: '1:34.935', totalTime: '+27.135', penaltySeconds: 0, penaltyLabel: '3 пит-стопа • Старт P9 → P17', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 1, stops: 3, bestLap: '1:32.934', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: 'Старт с поула P1 → P18 (3 пит-стопа, +1 круг)', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 19, stops: 2, bestLap: '1:33.154', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const CANADA_RACE_2027_RESULTS = [
  { driverId: 'drv-23', grid: 1, stops: 2, bestLap: '1:13.984', totalTime: '46:29.518', penaltySeconds: 0, penaltyLabel: '🏆 Победа с поула (Ferrari)! Вторая победа подряд!', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 2, stops: 1, bestLap: '1:13.884', totalTime: '+3.016', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Mercedes (P2)', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 3, stops: 1, bestLap: '1:14.119', totalTime: '+3.598', penaltySeconds: 0, penaltyLabel: '🥉 Подиум McLaren (P3)', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 20, stops: 3, bestLap: '1:13.228', totalTime: '+7.723', penaltySeconds: 0, penaltyLabel: '⚡ Феноменальный прорыв P20 → P4 (+16 позиций) + Fastest Lap (1:13.228)!', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 4, stops: 1, bestLap: '1:14.226', totalTime: '+8.134', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 5, stops: 2, bestLap: '1:14.519', totalTime: '+8.243', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 7, stops: 1, bestLap: '1:14.086', totalTime: '+8.495', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 13, stops: 1, bestLap: '1:14.294', totalTime: '+9.005', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 12, stops: 1, bestLap: '1:14.432', totalTime: '+9.607', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-6', grid: 18, stops: 3, bestLap: '1:13.466', totalTime: '+15.596', penaltySeconds: 0, penaltyLabel: 'Прорыв P18 → P10 (+8 позиций, 1 очко для Williams)', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 6, stops: 1, bestLap: '1:14.525', totalTime: '+16.035', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 17, stops: 3, bestLap: '1:13.260', totalTime: '+16.089', penaltySeconds: 0, penaltyLabel: '⚖️ Решение стюардов: обмен позициями с P12 (DSQ отменён)', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 19, stops: 3, bestLap: '1:13.519', totalTime: '+21.979', penaltySeconds: 0, penaltyLabel: 'Прорыв P19 → P13 (3 пит-стопа)', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 14, stops: 1, bestLap: '1:15.375', totalTime: '+22.691', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 10, stops: 1, bestLap: '1:15.290', totalTime: '+25.256', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 15, stops: 1, bestLap: '1:14.413', totalTime: '+26.672', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 16, stops: 2, bestLap: '1:14.396', totalTime: '+26.797', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 9, stops: 1, bestLap: '1:13.962', totalTime: '+4 Laps', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 8, stops: 0, bestLap: '1:15.022', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-21', grid: 11, stops: 1, bestLap: '1:14.543', totalTime: 'DSQ', penaltySeconds: 0, penaltyLabel: '⚖️ Обмен позициями с Юрием Захарчуком (P12 → P20)', status: 'DSQ' }
];

const JAPAN_RACE_2027_RESULTS = [
  { driverId: 'drv-6', grid: 1, stops: 1, bestLap: '1:31.305', totalTime: '42:18.984', penaltySeconds: 0, penaltyLabel: '🏆 Большой шлем на Сузуке: Поул + Победа + FL (1:31.305)!', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 2, stops: 1, bestLap: '1:31.543', totalTime: '+1.663', penaltySeconds: 0, penaltyLabel: '🥈 Подиум Ferrari (P2, +1.663с)', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 9, stops: 1, bestLap: '1:31.595', totalTime: '+11.500', penaltySeconds: 3, penaltyLabel: '🥉 Прорыв на подиум P9 → P3 (Aston Martin) • ⚠️ Штраф x1 (+3 secs.)', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 3, stops: 1, bestLap: '1:31.903', totalTime: '+13.750', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 6, stops: 1, bestLap: '1:32.471', totalTime: '+15.568', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 8, stops: 1, bestLap: '1:32.230', totalTime: '+17.682', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 7, stops: 1, bestLap: '1:32.352', totalTime: '+19.559', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-13', grid: 10, stops: 1, bestLap: '1:32.517', totalTime: '+23.778', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 14, stops: 1, bestLap: '1:32.546', totalTime: '+28.297', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 11, stops: 1, bestLap: '1:32.482', totalTime: '+34.559', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 19, stops: 1, bestLap: '1:32.569', totalTime: '+36.344', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P19 → P11 (+8 позиций)', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 15, stops: 1, bestLap: '1:32.661', totalTime: '+49.549', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 4, stops: 1, bestLap: '1:33.700', totalTime: '+53.948', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 13, stops: 1, bestLap: '1:32.840', totalTime: '+56.005', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 17, stops: 1, bestLap: '1:33.066', totalTime: '+56.297', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 20, stops: 1, bestLap: '1:32.519', totalTime: '+56.667', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 5, stops: 1, bestLap: '1:32.448', totalTime: '+57.163', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 18, stops: 1, bestLap: '1:32.861', totalTime: '+57.568', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 12, stops: 2, bestLap: '1:31.970', totalTime: '+1:11.526', penaltySeconds: 0, penaltyLabel: '2 пит-стопа • Старт P12 → P19', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 16, stops: 1, bestLap: '1:32.690', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

const BELGIUM_RACE_2027_RESULTS = [
  { driverId: 'drv-6', grid: 3, stops: 1, bestLap: '1:47.234', totalTime: '41:58.198', penaltySeconds: 0, penaltyLabel: '🏆 Победа в Спа (P3 → P1)! Вторая победа Миколы подряд!', status: 'FINISHED' },
  { driverId: 'drv-1', grid: 1, stops: 1, bestLap: '1:47.371', totalTime: '+2.943', penaltySeconds: 0, penaltyLabel: '🥈 Подиум с поула (Aston Martin, +2.943с)', status: 'FINISHED' },
  { driverId: 'drv-23', grid: 2, stops: 1, bestLap: '1:47.234', totalTime: '+9.658', penaltySeconds: 0, penaltyLabel: '🥉 Подиум Ferrari (P3)', status: 'FINISHED' },
  { driverId: 'drv-26', grid: 8, stops: 1, bestLap: '1:47.860', totalTime: '+12.246', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-15', grid: 14, stops: 1, bestLap: '1:47.353', totalTime: '+22.282', penaltySeconds: 0, penaltyLabel: '⚡ Прорыв P14 → P5 (+9 позиций, Red Bull)', status: 'FINISHED' },
  { driverId: 'drv-21', grid: 11, stops: 1, bestLap: '1:48.104', totalTime: '+22.954', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-9', grid: 13, stops: 1, bestLap: '1:47.554', totalTime: '+23.414', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-18', grid: 6, stops: 1, bestLap: '1:47.742', totalTime: '+23.811', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-22', grid: 9, stops: 1, bestLap: '1:48.044', totalTime: '+24.264', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-5', grid: 5, stops: 1, bestLap: '1:48.025', totalTime: '+24.508', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-20', grid: 15, stops: 1, bestLap: '1:48.121', totalTime: '+24.818', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-19', grid: 10, stops: 1, bestLap: '1:47.973', totalTime: '+28.806', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-11', grid: 4, stops: 2, bestLap: '1:46.521', totalTime: '+49.614', penaltySeconds: 0, penaltyLabel: '2 пит-стопа • Старт P4 → P13', status: 'FINISHED' },
  { driverId: 'drv-7', grid: 12, stops: 2, bestLap: '1:48.753', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-8', grid: 20, stops: 1, bestLap: '1:48.210', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-12', grid: 18, stops: 1, bestLap: '1:47.927', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-16', grid: 16, stops: 1, bestLap: '1:48.514', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '', status: 'FINISHED' },
  { driverId: 'drv-17', grid: 17, stops: 3, bestLap: '1:45.040', totalTime: '+1 Lap', penaltySeconds: 0, penaltyLabel: '⚡ Fastest Lap (1:45.040, вне топ-10 — без бонуса) • 3 пит-стопа', status: 'FINISHED' },
  { driverId: 'drv-25', grid: 7, stops: 1, bestLap: '1:47.762', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' },
  { driverId: 'drv-13', grid: 19, stops: 1, bestLap: '1:49.690', totalTime: 'DNF', penaltySeconds: 0, penaltyLabel: '🚨 Сход (DNF)', status: 'DNF' }
];

// Official 2027-1 Season Races based on FIA CALENDAR 2027-1 (23 Rounds + Sprint weekends)
export const DEFAULT_RACES_2027_1 = CALENDAR_2027_1.flatMap((cal) => {
  const baseFields = {
    round: cal.round,
    officialName: cal.officialName,
    date: cal.dates,
    circuit: cal.circuit,
    country: cal.country,
    countryCode: cal.countryCode,
    city: cal.city,
    laps: cal.laps,
    circuitLength: cal.circuitLength,
    raceDistance: cal.raceDistance,
    drsZones: cal.drsZones,
    lapRecord: cal.lapRecord,
    region: cal.region,
    trackMap: cal.trackMap,
    fastestLapDriverId: ''
  };

  const events = [];

  if (cal.hasSprint) {
    const isRound1 = cal.round === 1;
    const isRound5 = cal.round === 5;
    const isRound6 = cal.round === 6;
    const isRound7 = cal.round === 7;
    const isRound9 = cal.round === 9;
    events.push({
      ...baseFields,
      id: `2027-race-${cal.round}-sprint`,
      title: `${cal.name} Sprint`,
      subtitle: `${cal.circuit.toUpperCase()} - ROUND ${cal.round} (SPRINT)`,
      status: isRound1 || isRound5 || isRound6 || isRound7 || isRound9 ? 'completed' : 'upcoming',
      isSprint: true,
      driverOfTheDayId: isRound1 ? 'drv-6' : isRound5 ? 'drv-1' : isRound6 ? 'drv-23' : isRound7 ? 'drv-6' : isRound9 ? 'drv-23' : '',
      incidentNote: isRound1
        ? '🇦🇹 Открытие сезона 2027-1 в Австрии (Red Bull Ring — Спринт): Действующий чемпион Микола Ярема (kolyacoolguy) в дебютном заезде за Williams Racing стартовал 3-м, прорвался на 1-е место и разгромил пелотон с отрывом +12.722с (лучший круг 1:11.413)! Льюис Хэмилтон (Mercedes) и Юки Цунода (AlphaTauri) на подиуме. Сашко Громов (PABV) взял поул-позицию спринта за Aston Martin и финишировал 6-м, а его напарник Юрий Захарчук (KillerplautzeGer) взял 1 очко (P8). Вадим Манштейн (Ferrari) после старта с P2 опустился на P17, Денис Коваленко (Williams) совершил пит-стоп и стал 18-м. Макс Ферстаппен (Red Bull) сошёл (DNF).'
        : isRound5
          ? '🇧🇷 Гран-при Сан-Паулу 2027-1 (Interlagos — Спринт): Тотальное доминирование Юрия Захарчука (Kierplaut1, Aston Martin) — победа с поула с отрывом +9.820с и лучшим кругом 1:10.592 (8 очков)! Микола Ярема (Williams, P2) и Вадим Манштейн (Ferrari, P3) на подиуме спринта. Сашко Писаренко (Aston Martin) финишировал 4-м, Денис Коваленко (Williams) замкнул топ-5 (4 очка).'
          : isRound6
            ? '🇦🇺 Гран-при Австралии 2027-1 (Albert Park — Спринт): Плотный спринт в Мельбурне! Вадим Манштейн (_erich_manstein_, Ferrari) выиграл гонку (8 очков), опередив Сашка Писаренко (PABV, Aston Martin) всего на +0.825с, а Микола Ярема (kolyacoolguy, Williams) замкнул подиум (P3). Денис Коваленко (Williams) прорвался с 12-го на 5-е место (4 очка). Обладатель поула Юрий Захарчук (Kierplaut1) сошёл с дистанции (DNF) вместе с Хэмилтоном и Чжоу.'
            : isRound7
              ? '🇺🇸 Гран-при США 2027-1 (COTA — Спринт): Победа Миколы Яремы (kolyacoolguy, Williams Racing) с отрывом +1.065с! Юрий Захарчук (Kierplaut1, Aston Martin) финишировал 2-м с быстрейшим кругом спринта (1:37.328), Вадим Манштейн (Ferrari) взял 3-е место. Денис Коваленко (Williams) финишировал 4-м, а обладатель поула Сашко Писаренко (PABV) замкнул топ-5.'
              : isRound9
                ? '🇪🇸 Гран-при Испании 2027-1 (Barcelona-Catalunya — Спринт): Победа Вадима Манштейна (_erich_manstein_, Ferrari) с поул-позиции (8 очков)! Дуэт Williams Racing — Денис Коваленко (P2) и Микола Ярема (P3) — оформил двойной подиум, Сашко Писаренко стал 4-м, а Юрий Захарчук прорвался с 15-го на 7-е место (+8 позиций, 2 очка).'
                : '',
      results: isRound1
        ? AUSTRIA_SPRINT_2027_RESULTS
        : isRound5
          ? SAO_PAULO_SPRINT_2027_RESULTS
          : isRound6
            ? AUSTRALIA_SPRINT_2027_RESULTS
            : isRound7
              ? USA_SPRINT_2027_RESULTS
              : isRound9
                ? SPAIN_SPRINT_2027_RESULTS
                : []
    });
  }

  const isRound1 = cal.round === 1;
  const isRound2 = cal.round === 2;
  const isRound3 = cal.round === 3;
  const isRound4 = cal.round === 4;
  const isRound5 = cal.round === 5;
  const isRound6 = cal.round === 6;
  const isRound7 = cal.round === 7;
  const isRound8 = cal.round === 8;
  const isRound9 = cal.round === 9;
  const isRound10 = cal.round === 10;
  const isRound11 = cal.round === 11;
  const isRound12 = cal.round === 12;
  const isRound13 = cal.round === 13;

  events.push({
    ...baseFields,
    id: `2027-race-${cal.round}`,
    title: cal.name,
    subtitle: `${cal.circuit.toUpperCase()} - ROUND ${cal.round}${cal.hasSprint ? ' (MAIN RACE)' : ''}`,
    status: isRound1 || isRound2 || isRound3 || isRound4 || isRound5 || isRound6 || isRound7 || isRound8 || isRound9 || isRound10 || isRound11 || isRound12 || isRound13 ? 'completed' : 'upcoming',
    isSprint: false,
    fastestLapDriverId: isRound1 ? 'drv-1' : isRound2 ? 'drv-11' : isRound3 ? 'drv-1' : isRound4 ? 'drv-11' : isRound5 ? 'drv-20' : isRound6 ? 'drv-6' : isRound7 ? 'drv-23' : isRound8 ? 'drv-1' : isRound9 ? 'drv-23' : isRound10 ? 'drv-23' : isRound11 ? 'drv-11' : isRound12 ? 'drv-6' : isRound13 ? 'drv-17' : '',
    driverOfTheDayId: isRound1 ? 'drv-23' : isRound2 ? 'drv-11' : isRound3 ? 'drv-1' : isRound4 ? 'drv-9' : isRound5 ? 'drv-6' : isRound6 ? 'drv-6' : isRound7 ? 'drv-21' : isRound8 ? 'drv-1' : isRound9 ? 'drv-20' : isRound10 ? 'drv-9' : isRound11 ? 'drv-11' : isRound12 ? 'drv-6' : isRound13 ? 'drv-15' : '',
    incidentNote: isRound1
      ? '🇦🇹 Гран-при Австрии 2027-1 (Red Bull Ring — Основная гонка): Драматичный финал уик-энда! Сашко Громов/Писаренко (PABV) приносит Aston Martin сенсационную победу (старт P5 → P1)! Вадим Манштейн (_erich_manstein_, Ferrari) совершил невероятный прорыв с 15-го места и финишировал 2-м всего в 1.512с от лидера! Юки Цунода (AlphaTauri) взял второй подиум за уик-энд (P3). Денис Коваленко (ProstoDenya, Williams) прорвался с последнего 20-го места на 6-е (+14 позиций)! Обладатель поула Микола Ярема (kolyacoolguy, Williams) и Серхио Перес (Red Bull) сошли с дистанции (DNF). Юрий Захарчук (KillerplautzeGer, Aston Martin) поставил абсолютный лучший круг гонки (1:07.035), но финишировал 15-м после 2 пит-стопов (без бонусного очка).'
      : isRound2
        ? '🇭🇺 Гран-при Венгрии 2027-1 (Hungaroring): Вторая победа подряд Сашка Писаренко (PABV, Aston Martin) + Fastest Lap (1:19.634, 26 очков)! Денис Коваленко (ProstoDenya, Williams Racing) на стратегии одного пит-стопа прорвался с 5-го на 2-е место (+7.635с). Обладатель поула Юрий Захарчук (KillerplautzeGer) принёс Aston Martin двойной подиум (P3), а Вадим Манштейн (_erich_manstein_, Ferrari) финишировал 4-м. Макс Ферстаппен (P5) получил штраф +5 сек, Микола Ярема после 3 пит-стопов стал 8-м.'
        : isRound3
          ? '🇫🇷 Гран-при Франции 2027-1 (Circuit Paul Ricard): Полное доминирование украинских пилотов! Юрий Захарчук (KillerplautzeGer, Aston Martin) конвертировал поул-позицию в уверенную победу с лучшим кругом (1:33.732, 26 очков)! Вадим Манштейн (_erich_manstein_, Ferrari) финишировал 2-м, а Сашко Писаренко (PABV, Aston Martin) несмотря на штраф +3 сек забрал 3-е место и двойной подиум для Aston Martin! Денис Коваленко (P4) и Микола Ярема (P5) из Williams Racing замкнули топ-5.'
          : isRound4
            ? '🇲🇽 Гран-при Мехико 2027-1 (Autódromo Hermanos Rodríguez): Победный дубль Aston Martin! Юрий Захарчук (Kierplaut1) стартовал 2-м и выиграл гонку (25 очков), а Сашко Писаренко (PABV) дополнил 1-2 дубль на 2-м месте с быстрейшим кругом (1:19.168, 19 очков)! Обладатель поула Вадим Манштейн (_erich_manstein_, Ferrari) получил штраф +3 сек, но удержался на подиуме (P3). Валттери Боттас (P13 → P5) и Гуаньюй Чжоу (P14 → P7) принесли Alfa Romeo мощные очки. Уик-энд Williams не задался: Ярема — 13-й, Коваленко — 16-й (оба по 2 пит-стопа). Риккардо, Окон и Хэмилтон сошли (DNF).'
            : isRound5
              ? '🇧🇷 Гран-при Сан-Паулу 2027-1 (Interlagos — Основная гонка): Первая победа Миколы Яремы (kolyacoolguy) в основной гонке за Williams Racing (старт P2 → P1, 2 пит-стопа)! Вадим Манштейн (_erich_manstein_, Ferrari) на 3 пит-стопах финишировал 2-м (+3.921с), а обладатель поула Юрий Захарчук (Kierplaut1, Aston Martin) пробился на 3-е место даже после 4 пит-стопов! Сашко Писаренко (PABV) прорвался с 9-го на 4-е место, Денис Коваленко (Williams) финишировал 5-м. Быстрейший круг гонки забрал Гуаньюй Чжоу (Alfa Romeo, 1:11.854, P7).'
              : isRound6
                ? '🇦🇺 Гран-при Австралии 2027-1 (Albert Park — Основная гонка): Триумф Williams Racing под дождём в Мельбурне! Микола Ярема (kolyacoolguy) выиграл гонку с лучшим кругом (1:23.900, 26 очков), а Денис Коваленко (ProstoDenya) на стратегии 1 пит-стопа дополнил двойной подиум команды на 3-м месте! Сашко Писаренко (PABV, Aston Martin) финишировал 2-м (+2.983с). Обладатель поула Вадим Манштейн (_erich_manstein_, Ferrari) сошёл (DNF) вместе с Ферстаппеном и Боттасом, а Юрий Захарчук (Kierplaut1) прорвался с 19-го на 11-е место.'
                : isRound7
                  ? '🇺🇸 Гран-при США 2027-1 (COTA — Основная гонка): Уверенная победа Вадима Манштейна (_erich_manstein_, Ferrari) с отрывом +26.263с и лучшим кругом (1:37.621, 26 очков)! Сашко Писаренко (PABV, Aston Martin) финишировал 2-м, а Даниэль Риккардо (AlphaTauri) сотворил сенсацию и взял подиум (P9 → P3). Юрий Захарчук (Kierplaut1) получил штраф +3 сек (P4), Денис Коваленко и Микола Ярема (Williams) финишировали на 5-м и 6-м местах.'
                  : isRound8
                    ? '🇺🇸 Гран-при Лас-Вегаса 2027-1 (Las Vegas Strip Circuit): Большой шлем и победный дубль Aston Martin на ночной трассе! Юрий Захарчук (Kierplaut1) выиграл с поула с лучшим кругом (1:36.051, 26 очков), а Сашко Писаренко (PABV) финишировал 2-м (+4.752с)! Оскар Пиастри (McLaren) замкнул подиум (P3), Даниэль Риккардо (AlphaTauri) прорвался с 12-го на 4-е место, а Микола Ярема (Williams) стал 5-м. Неудачная гонка для Вадима Манштейна (P17, 3 пит-стопа) и Дениса Коваленко (P18, штраф +3 сек). Окон и Норрис сошли (DNF).'
                    : isRound9
                      ? '🇪🇸 Гран-при Испании 2027-1 (Barcelona-Catalunya — Основная гонка): Абсолютный уик-энд Вадима Манштейна (_erich_manstein_, Ferrari)! После победы в спринте он взял поул, выиграл основную гонку с отрывом +16.508с и поставил лучший круг (1:15.265, 26 очков)! Денис Коваленко (ProstoDenya, Williams) финишировал 2-м, а Гуаньюй Чжоу (Alfa Romeo) сенсационно забрал подиум (P3). Сашко Писаренко — 4-й, Микола Ярема — 5-й, Юрий Захарчук опустился с 7-го на 18-е место. Хюлькенберг и Ферстаппен сошли (DNF).'
                      : isRound10
                        ? '🇧🇭 Гран-при Бахрейна 2027-1 (Sakhir): Вторая победа подряд Вадима Манштейна (_erich_manstein_, Ferrari) с лучшим кругом (1:32.512, 26 очков)! Сашко Писаренко (PABV, Aston Martin) финишировал 2-м (+1.445с), Макс Ферстаппен (Red Bull) замкнул подиум (P3). Валттери Боттас прорвался с 15-го на 6-е место. Неудачная гонка для остальных: Денис Коваленко — 13-й (штраф +8 сек), Юрий Захарчук — 17-й, обладатель поула Микола Ярема — 18-й (+1 круг). Цунода сошёл (DNF), Риккардо не стартовал.'
                        : isRound11
                          ? '🇨🇦 Гран-при Канады 2027-1 (Circuit Gilles-Villeneuve): Хет-трик побед Вадима Манштейна (_erich_manstein_, Ferrari) с поул-позиции! Льюис Хэмилтон (Mercedes) и Оскар Пиастри (McLaren) на подиуме. Сашко Писаренко (PABV, Aston Martin) сотворил невероятный прорыв с 20-го на 4-е место (+16 позиций) и забрал Fastest Lap (1:13.228)! Микола Ярема прорвался с 18-го на 10-е место (1 очко), Денис Коваленко стал 13-м. По решению стюардов Юрий Захарчук (Kierplaut1) обменялся позициями с Даниэлем Риккардо (P12 ↔ P20). Хюлькенберг сошёл (DNF).'
                          : isRound12
                            ? '🇯🇵 Гран-при Японии 2027-1 (Suzuka): Большой шлем Миколы Яремы (kolyacoolguy, Williams Racing) — поул, победа и лучший круг (1:31.305, 26 очков)! Вадим Манштейн (_erich_manstein_, Ferrari) финишировал 2-м (+1.663с), а Юрий Захарчук (Kierplaut1, Aston Martin) прорвался с 9-го места на подиум (P3) несмотря на штраф +3 сек! Сашко Писаренко стал 4-м, Денис Коваленко — 19-м (2 пит-стопа). Гуаньюй Чжоу сошёл (DNF).'
                            : isRound13
                              ? '🇧🇪 Гран-при Бельгии 2027-1 (Spa-Francorchamps): Вторая победа подряд Миколы Яремы (kolyacoolguy, Williams Racing, старт P3 → P1)! Обладатель поула Юрий Захарчук (Kierplaut1, Aston Martin) финишировал 2-м (+2.943с), Вадим Манштейн (_erich_manstein_, Ferrari) замкнул подиум (P3). Серхио Перес прорвался с 14-го на 5-е место (+9 позиций). Сашко Писаренко (P4 → P13) и Денис Коваленко (P18, 3 пит-стопа, Fastest Lap 1:45.040 вне топ-10) провели сложную гонку. Хэмилтон и Окон сошли (DNF).'
                              : '',
    results: isRound1
      ? AUSTRIA_RACE_2027_RESULTS
      : isRound2
        ? HUNGARY_RACE_2027_RESULTS
        : isRound3
          ? FRANCE_RACE_2027_RESULTS
          : isRound4
            ? MEXICO_RACE_2027_RESULTS
            : isRound5
              ? SAO_PAULO_RACE_2027_RESULTS
              : isRound6
                ? AUSTRALIA_RACE_2027_RESULTS
                : isRound7
                  ? USA_RACE_2027_RESULTS
                  : isRound8
                    ? LAS_VEGAS_RACE_2027_RESULTS
                    : isRound9
                      ? SPAIN_RACE_2027_RESULTS
                      : isRound10
                        ? BAHRAIN_RACE_2027_RESULTS
                        : isRound11
                          ? CANADA_RACE_2027_RESULTS
                          : isRound12
                            ? JAPAN_RACE_2027_RESULTS
                            : isRound13
                              ? BELGIUM_RACE_2027_RESULTS
                              : []
  });

  return events;
});

export const DEFAULT_TRANSFERS_2027_1 = [
  {
    id: 'tr-2027-1',
    driverName: 'Микола Ярема & Денис Коваленко',
    type: 'TRANSFERRED',
    title: 'Чемпионский дуэт Red Bull переходит в Williams Racing!',
    subtitle: 'Чемпион мира 2026 Микола Ярема (#67) и бронзовый призёр Денис Коваленко (#88) объединяются в легендарной команде Williams Racing на сезон 2027-1!',
    image: '/portraits/kolya_williams_nobg.png',
    fromTeam: 'Red Bull Racing',
    toTeam: 'Williams Racing',
    badgeText: 'WILLIAMS LINEUP'
  },
  {
    id: 'tr-2027-2',
    driverName: 'Юрий Захарчук & Сашко Громов',
    type: 'TRANSFERRED',
    title: 'Украинский дуэт Захарчук (#69) и PABV (#95) переходит в Aston Martin!',
    subtitle: 'Бывшие пилоты Mercedes-AMG пересаживаются за руль зелёных болидов Aston Martin и уже в первой квалификации в Австрии берут поул-позицию спринта!',
    image: '/announcements/pisarenko_mercedes.png',
    fromTeam: 'Mercedes-AMG Petronas',
    toTeam: 'Aston Martin',
    badgeText: 'ASTON MARTIN LINEUP'
  },
  {
    id: 'tr-2027-3',
    driverName: 'Вадим Манштейн (_erich_manstein_)',
    type: 'EXTENDED',
    title: 'Scuderia Ferrari продлила контракт с Вадимом Манштейном на сезон 2027-1!',
    subtitle: 'После сенсационной победы в Абу-Даби команда из Маранелло продлила контракт с Вадимом Манштейном (#5) на новый сезон в паре с Шарлем Леклером!',
    image: '/announcements/manstein_ferrari.jpg',
    fromTeam: 'Scuderia Ferrari',
    toTeam: 'Scuderia Ferrari',
    badgeText: 'CONTRACT EXTENDED'
  },
  {
    id: 'tr-2027-4',
    driverName: 'Льюис Хэмилтон & Джордж Расселл',
    type: 'TRANSFERRED',
    title: 'Mercedes-AMG Petronas подписала Хэмилтона (#44) и Расселла (#63)',
    subtitle: 'После ухода Юрия Захарчука и Сашка Писаренко в Aston Martin команда Mercedes была вынуждена искать новых пилотов и сделала ставку на британский дуэт.',
    image: '/portraits/standing/hamilton.webp',
    fromTeam: 'Free Agents',
    toTeam: 'Mercedes-AMG Petronas',
    badgeText: 'MERCEDES NEW LINEUP'
  },
  {
    id: 'tr-2027-5',
    driverName: 'Макс Ферстаппен & Серхио Перес',
    type: 'TRANSFERRED',
    title: 'Red Bull Racing подписала Ферстаппена (#1) и Переса (#11)',
    subtitle: 'Из-за перехода Миколы Яремы и Дениса Коваленко в Williams Racing команда Red Bull также оказалась вынуждена полностью обновить состав пилотов.',
    image: '/portraits/standing/verstappen.webp',
    fromTeam: 'Free Agents',
    toTeam: 'Red Bull Racing',
    badgeText: 'RED BULL NEW LINEUP'
  }
];

export const DEFAULT_PENALTIES_2027_1 = [
  { id: 'pen-2027-1', driverId: 'drv-11', raceId: '2027-race-3', type: 'TIME', value: 3, reason: 'Track limits warning x1 (+3 secs.)', date: '2027-04-25' },
  { id: 'pen-2027-2', driverId: 'drv-18', raceId: '2027-race-2', type: 'TIME', value: 5, reason: 'Time penalty x1 (+5 secs.)', date: '2027-04-11' },
  { id: 'pen-2027-3', driverId: 'drv-23', raceId: '2027-race-4', type: 'TIME', value: 3, reason: 'Track limits warning x1 (+3 secs.)', date: '2027-05-09' },
  { id: 'pen-2027-4', driverId: 'drv-12', raceId: '2027-race-6-sprint', type: 'TIME', value: 5, reason: 'Time penalty x1 (+5 secs.)', date: '2027-06-05' },
  { id: 'pen-2027-5', driverId: 'drv-15', raceId: '2027-race-6-sprint', type: 'TIME', value: 5, reason: 'Time penalty x1 (+5 secs.)', date: '2027-06-05' },
  { id: 'pen-2027-6', driverId: 'drv-1', raceId: '2027-race-7', type: 'TIME', value: 3, reason: 'Track limits warning x1 (+3 secs.)', date: '2027-06-20' },
  { id: 'pen-2027-7', driverId: 'drv-17', raceId: '2027-race-8', type: 'TIME', value: 3, reason: 'Track limits warning x1 (+3 secs.)', date: '2027-07-04' },
  { id: 'pen-2027-8', driverId: 'drv-25', raceId: '2027-race-8', type: 'TIME', value: 10, reason: 'Post-race time penalty (+10 secs.)', date: '2027-07-04' },
  { id: 'pen-2027-9', driverId: 'drv-16', raceId: '2027-race-9', type: 'TIME', value: 10, reason: 'Post-race time penalty (+10 secs.)', date: '2027-07-18' },
  { id: 'pen-2027-10', driverId: 'drv-17', raceId: '2027-race-10', type: 'TIME', value: 8, reason: 'Time penalty x2 (+8 secs.)', date: '2027-08-01' },
  { id: 'pen-2027-11', driverId: 'drv-1', raceId: '2027-race-12', type: 'TIME', value: 3, reason: 'Track limits warning x1 (+3 secs.)', date: '2027-09-05' }
];

export const SEASON_2027_1_DATA = {
  seasonId: '2027-1',
  seasonName: 'Сезон 2027-1',
  year: 2027,
  teams: DEFAULT_TEAMS,
  drivers: DEFAULT_DRIVERS_2027_1,
  races: DEFAULT_RACES_2027_1,
  penalties: DEFAULT_PENALTIES_2027_1,
  pointsMap: DEFAULT_POINTS_MAP,
  fastestLapPoints: 1,
  transfers: DEFAULT_TRANSFERS_2027_1
};
