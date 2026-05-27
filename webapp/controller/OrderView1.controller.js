sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, Fragment, JSONModel, MessageToast) {

    "use strict";

    return Controller.extend("projectod.controller.OrderView1",{

        onInit: function () {
            this.oModel = this.getOwnerComponent().getModel();

            this.oDialog = null;
        },

        // 🚀 OPEN CREATE DIALOG
        onCreate: function () {

            var oData = {
                Ono: "",
                Delno: "",
                Ddate: "",
                Pm: ""
            };

            this._openDialog(oData);
        },
        _openDialog: function (oData) {

            var oView = this.getView();
            var that = this;

            if (!this.oDialog) {

                Fragment.load({
                    id: oView.getId(),
                    name: "projectod.view.fragment.CreateDialog",
                    controller: this
                }).then(function (oDialog) {

                    that.oDialog = oDialog;

                    oView.addDependent(that.oDialog);

                    // JSON model for fragment
                    var oJsonModel = new JSONModel(oData);

                    that.oDialog.setModel(oJsonModel, "dialog");

                    that.oDialog.open();

                });

            } else {

                var oJsonModel = new JSONModel(oData);

                this.oDialog.setModel(oJsonModel, "dialog");

                this.oDialog.open();
            }
        },

   
        onSave: function () {

            var oData = this.oDialog
                .getModel("dialog")
                .getData();

            var that = this;

       
            if (!oData.Ono || !oData.Delno) {

                MessageToast.show("Enter mandatory fields");

                return;
            }

            // CREATE in OData
            this.oModel.create("/USERDATASet", oData, {

                success: function () {

                    MessageToast.show("Created Successfully");

                    that.oModel.refresh(true);

                    that.oDialog.close();
                },

                error: function (oError) {

                    console.log(oError);

                    MessageToast.show("Create Failed");
                }
            });
        },


         // 🚀 DELETE SELECTED ROW
onDelete: function () {

    // Get table
    var oTable = this.byId("salesTable");

    // Get selected row
    var oItem = oTable.getSelectedItem();

    // Validation
    if (!oItem) {

        sap.m.MessageToast.show("Select a row");

        return;
    }

    // Get selected row path
    var sPath = oItem
        .getBindingContext()
        .getPath();

    var that = this;

    // Delete from backend
    this.oModel.remove(sPath, {

        success: function () {

            sap.m.MessageToast.show("Deleted Successfully");

            // Refresh table
            that.oModel.refresh(true);

            // Remove selection
            oTable.removeSelections(true);
        },

        error: function (oError) {

            console.log(oError);

            sap.m.MessageToast.show("Delete Failed");
        }
    });
},
        onClose: function () {

            this.oDialog.close();
        }
    });

});