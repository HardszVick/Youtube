import { FastifyReply, FastifyRequest } from "fastify";
import ytdl from "@distube/ytdl-core";

const YoutubeMP4Handler = async (
  req: FastifyRequest<{ Querystring: { url: string } }>,
  rep: FastifyReply
) => {
  const { url } = req.query;
  if (!ytdl.validateURL(url)) {
    return rep.status(400).send({ error: "URL inválida" });
  }

  rep.header("Content-Type", "video/mp4");
  rep.header("Content-Disposition", 'attachment; filename="video.mp4"');

  const stream = ytdl(url, {
    filter: "videoandaudio",
    quality: "highest",
    requestOptions: {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
      },
    },
  });

  return rep.send(stream);
};

export default YoutubeMP4Handler;
