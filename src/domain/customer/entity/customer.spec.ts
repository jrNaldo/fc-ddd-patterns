import Address from "../value-object/address";
import Customer from "./customer";
import EnviaConsoleLog1Handler from "../event/handler/enviar-console-log1.handler";
import EnviaConsoleLog2Handler from "../event/handler/enviar-console-log2.handler";
import EventDispatcher from "../../@shared/event/event-dispatcher";
import EnviaConsoleLogHandler from "../event/handler/enviar-console-log.handler";

describe("Customer unit tests", () => {
  it("should throw error when id is empty", () => {
    expect(() => {
      let customer = new Customer("", "John");
    }).toThrowError("Id is required");
  });

  it("should throw error when name is empty", () => {
    expect(() => {
      let customer = new Customer("123", "");
    }).toThrowError("Name is required");
  });

  it("should change name", () => {
    // Arrange
    const customer = new Customer("123", "John");

    // Act
    customer.changeName("Jane");

    // Assert
    expect(customer.name).toBe("Jane");
  });

  it("should activate customer", () => {
    const customer = new Customer("1", "Customer 1");
    const address = new Address("Street 1", 123, "13330-250", "São Paulo");
    customer.Address = address;

    customer.activate();

    expect(customer.isActive()).toBe(true);
  });

  it("should throw error when address is undefined when you activate a customer", () => {
    expect(() => {
      const customer = new Customer("1", "Customer 1");
      customer.activate();
    }).toThrowError("Address is mandatory to activate a customer");
  });

  it("should deactivate customer", () => {
    const customer = new Customer("1", "Customer 1");

    customer.deactivate();

    expect(customer.isActive()).toBe(false);
  });

  it("should add reward points", () => {
    const customer = new Customer("1", "Customer 1");
    expect(customer.rewardPoints).toBe(0);

    customer.addRewardPoints(10);
    expect(customer.rewardPoints).toBe(10);

    customer.addRewardPoints(10);
    expect(customer.rewardPoints).toBe(20);
  });

  it("should add CustomerAddressChanged event when address is changed", () => {
    const customer = new Customer("1", "Customer 1");
    const address = new Address("Street 1", 123, "13330-250", "São Paulo");

    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    customer.changeAddress(address);
    const event = customer.events[1];
    
    eventDispatcher.register("CustomerAddressChanged", handler);
    eventDispatcher.notify(event);

    expect(event.constructor.name).toBe("CustomerAddressChanged");
  });

  it("should add CustomerCreatedEvent when customer is created", () => {
    const customer = new Customer("1", "Customer 1");

    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);
    
    const event = customer.events[0];

    eventDispatcher.notify(customer.events[0]);

    expect(event.constructor.name).toBe("CustomerCreatedEvent");
  });
});
