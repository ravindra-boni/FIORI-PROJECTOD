/*global QUnit*/

sap.ui.define([
	"projectod/controller/OrderView1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("OrderView1 Controller");

	QUnit.test("I should test the OrderView1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
