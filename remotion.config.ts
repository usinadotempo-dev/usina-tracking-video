import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// H.264 MP4, boa qualidade para web/anúncio.
Config.setCodec('h264');
Config.setCrf(18);
