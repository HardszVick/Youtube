import { FastifyInstance } from "fastify";
import pingHandler from "./ping/handler/ping.handler";
import YoutubeMP4Handler from "./youtube/handler/youtubemp4";

const V1Routes = async (app: FastifyInstance) => {
  app.get("/ping", pingHandler);
  app.get("/youtube/mp4", YoutubeMP4Handler);
};

export default V1Routes;
