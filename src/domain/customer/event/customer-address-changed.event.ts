import EventInterface from "../../@shared/event/event.interface";
import Address from "../value-object/address";

type CustomerAddressChangedProps = {
  id: string;
  name: string;
  address: Address;
};


export default class CustomerAddressChanged implements EventInterface {
  dataTimeOccurred: Date;
  eventData: CustomerAddressChangedProps;

  constructor(eventData: CustomerAddressChangedProps) {
    this.dataTimeOccurred = new Date();
    this.eventData = eventData;
  }
}   