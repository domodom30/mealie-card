import type { HomeAssistant, TodoItem } from '../types';

type Cancel = () => void;
type TodoItemsHandler = (items: TodoItem[]) => void;

function openSubscription(hass: HomeAssistant, entityId: string, onItems: TodoItemsHandler): Cancel {
  let active = true;
  const subscription = hass.connection?.subscribeMessage<{ items: TodoItem[] }>(
    ({ items }) => {
      if (active) onItems(items);
    },
    { type: 'todo/item/subscribe', entity_id: entityId }
  );
  subscription?.catch(() => undefined);

  return () => {
    active = false;
    subscription?.then((unsubscribe) => unsubscribe()).catch(() => undefined);
  };
}

export class TodoSubscription {
  private _entityId?: string;
  private _cancel?: Cancel;

  constructor(private readonly _onItems: TodoItemsHandler) {}

  public follow(hass: HomeAssistant, entityId: string | undefined): void {
    if (entityId === this._entityId) return;
    this.stop();
    if (!entityId) return;
    this._entityId = entityId;
    this._cancel = openSubscription(hass, entityId, this._onItems);
  }

  public stop(): void {
    this._cancel?.();
    this._cancel = undefined;
    this._entityId = undefined;
  }
}
