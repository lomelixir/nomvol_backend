//1.-IMPORTS
import pool from "../config/db";

//2.- CLASS CON MÉTODOS Y PROPIEDADES - FUNCIONES ASÍNCRONAS
class topicService {
  async allTopics() {
    try {
      const topics = await pool.query(`SELECT * FROM topics`);

      return topics;
    } catch (error) {
      console.log("topicService error:", error);
    }
  }

  async oneTopic(id: string) {
    try {
      const topic = await pool.query(
        `SELECT * FROM topics 
        WHERE topicid=$1`,
        [id],
      );

      return topic;
    } catch (error) {
      console.log("topicService error:", error);
    }
  }

  createTopic(topicData: any) {
    try {
    } catch (error) {
      console.log("topicService error:", error);
    }
  }

  updateTopic(id: string, topicData: string) {
    try {
    } catch (error) {
      console.log("topicService error:", error);
    }
  }

  async deleteTopic(id: string) {
    try {
      const deleted = await pool.query(
        `DELETE FROM topic 
        WHERE topicid=$1`,
        [id],
      );

      return deleted;
    } catch (error) {
      console.log("topicService error:", error);
    }
  }
}

export default new topicService();
