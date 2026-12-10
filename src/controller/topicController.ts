//1.- IMPORTS
import { Request, Response } from "express";
import topicService from "../service/topicService";

//2.- FUNCIONES INDIVIDUALES
export const allTopics = async (req: Request, res: Response) => {
  try {
    //delegar
    const topics = await topicService.allTopics();

    //responder
    res.json({
      success: "ok",
      data: topics?.rows,
    });
  } catch (error) {
    console.log("topicController error:", error);
  }
};
