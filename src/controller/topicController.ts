//1.- IMPORTS
import { Request, Response } from "express";
import topicService from "../service/topicService";
import { CreateTopicInput } from "../types/topic";

//2.- FUNCIONES INDIVIDUALES -EXPRESS 5, SIN TRY/CATCH, EXPRESS CAPTURA EL ERROR ATUTOMÁTICAMENTE.
export const allTopics = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  //delegar
  const topics = await topicService.allTopics();

  if (topics.rows.length === 0) {
    res.status(400).json({
      message: "There are not topics yet",
    });
    return;
  }

  //responder
  res.json({
    success: "ok",
    data: topics?.rows,
  });
};

export const oneTopic = async (req: Request, res: Response): Promise<void> => {
  //extraer
  const id = Number(req.params.id);

  //validar
  if (!Number.isInteger(id) || id <= 0) {
    //cortar ejecución y responder
    res.status(400).json({
      message: "invalid id",
    });
    return;
  }

  //delegar
  const topic = await topicService.oneTopic(id);

  if (topic.rows.length === 0) {
    res.status(400).json({
      message: "Topic not found",
    });
    return;
  }

  //responder
  res.json({
    success: "ok",
    data: topic.rows,
  });
};

export const createTopic = async (
  req: Request<{}, {}, CreateTopicInput>,
  res: Response,
): Promise<void> => {
  //extraer
  const topicData = req.body;

  //validar
  if (
    !topicData.name ||
    !topicData.description ||
    !topicData.detailText ||
    !topicData.pdfUrl
  ) {
    res.status(400).json({
      message: "Missing properties",
    });
    return;
  }

  //delegar
  const created = await topicService.createTopic(topicData);

  //responder
  res.json({
    success: "ok",
    data: created.rows[0],
  });
};

export const updateTopic = async (
  req: Request,
  res: Response,
): Promise<void> => {
  //extraer
  const id = Number(req.params.id);
  const topicData = req.body;

  //validar

  //delegar
  const updated = await topicService.updateTopic(id, topicData);

  //responder
  res.json({
    success: "ok",
    data: updated,
  });
};

export const deleteTopic = async (
  req: Request,
  res: Response,
): Promise<void> => {
  //extraer
  const id = Number(req.params.id);

  //validar
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid id",
    });
    return;
  }

  //delegar
  const deleted = await topicService.deleteTopic(id);

  //responder
  res.status(200).json({
    success: "Topic deleted",
  });
};
