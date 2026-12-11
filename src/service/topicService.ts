//1.-IMPORTS
import pool from "../config/db";
import { CreateTopicInput } from "../types/topic";

//2.- CLASE CON MÉTODOS - FUNCIONES ASÍNCRONAS. NO MANEJAR CATCH AQUÍ.
class topicService {
  async allTopics() {
    const topics = await pool.query(`SELECT * FROM topics`);

    return topics;
  }

  async oneTopic(id: number) {
    const topic = await pool.query(
      `SELECT * FROM topics 
        WHERE id=$1`,
      [id],
    );

    return topic;
  }

  async createTopic(topicData: CreateTopicInput) {
    const { name, description, detailText, pdfUrl } = topicData;

    const created = await pool.query(
      `
        INSERT INTO topics 
        (name, description, detail_text, pdf_url)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      
        `,
      [name, description, detailText, pdfUrl],
    );

    return created;
  }

  async updateTopic(id: number, topicData: CreateTopicInput) {
    const { name, description, detailText, pdfUrl } = topicData;

    const updated = await pool.query(
      `
        UPDATE topics
        SET name=$1, description=$2, detail_text=$3, pdf_url=$4
        WHERE id=$5
        RETURNING *
        `,
      [name, description, detailText, pdfUrl, id],
    );

    return updated;
  }

  async deleteTopic(id: number) {
    await pool.query(
      `DELETE FROM topic 
        WHERE topicid=$1`,
      [id],
    );
  }
}

//3.- EXPORTAR UNA INSTANCIA DE LA CLASE
export default new topicService();
