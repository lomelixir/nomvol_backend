//1.- CREAR TOPIC - BODY - CLIENTE
export interface CreateTopicInput {
  name: string;
  description: string;
  detailText: string;
  pdfUrl: string;
}

//2.- ANGULAR TOPIC CARD
export interface TopicCard {
  id: number;
  name: string;
  description: string;
}
