export interface CmsNotificationPayload {
  productId: number;
  name: string;
  price: number;
  partition: number;
  offset: string;
}

export interface CmsNotification {
  id: string;
  type: 'product-created';
  title: string;
  message: string;
  createdAt: string;
  source: {
    topic: string;
    eventType: string;
  };
  payload: CmsNotificationPayload;
}
