sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("datamanagerapp.controller.z_datamanagerapp_employeeMaster", {
        onInit: function ()
        {
            var oSelectedModel = new sap.ui.model.json.JSONModel({});
            this.getView().setModel(oSelectedModel, "selected");
        },
        onSelect: function (oEvent)
        {
            var oSelectedItem = oEvent.getSource().getSelectedItem();
            var oCtx = oSelectedItem.getBindingContext();
            var sPath = oCtx.getPath();
            var oModel = this.getView().getModel();
            var oBinding = oModel.bindContext(sPath);
            var that = this;
            oBinding.requestObject().then(function (oData) {
                var oSelected = new sap.ui.model.json.JSONModel(oData);
                that.getView().setModel(oSelected, "selected");
                that.getView().byId("_IDGenPanel").setVisible(true);
            });
        },
        onEdit: function ()
        {
            if (!this.selectedEmployeeID)
            {
                sap.m.MessageToast.show("Please select an employee to edit");
                return;
            }
            sap.m.MessageToast.show("Edit Employee ID: " + this.selectedEmployeeID);
        },

        onDelete: function ()
        {
            if (!this.selectedEmployeeID)
            {
                sap.m.MessageToast.show("Please select an employee to delete");
                return;
            }
            sap.m.MessageToast.show("Delete Employee ID: " + this.selectedEmployeeID);
        },
        onRefresh:function()
        {
            var oModel = this.getView().getModel();
            var oTable = this.byId("_IDGenTable");
            var oPanel = this.byId("_IDGenPanel");
            if (oModel && oModel.refresh)
            {
                oModel.refresh();
            }
            oTable.removeSelections(true);
            var oSelectedModel = this.getView().getModel("selected");
            oSelectedModel.setData({});
            oPanel.setVisible(false);
            this.selectedEmployeeID = null;
            sap.m.MessageToast.show("Data refreshed successfully");
        },
        onAdd: function ()
        {
            console.log("success");
            var oView = this.getView();
            var oData = {};
            var oModel = new sap.ui.model.json.JSONModel(oData);
            oView.setModel(oModel, "emp");
            if (!this.oDialog) {
                this.oDialog = sap.ui.xmlfragment(oView.getId(), "datamanagerapp.view.z_datamanagerapp_dataCollector", this);
                oView.addDependent(this.oDialog);
            }
            this.oDialog.open();
        },
        onCancel:function()
        {
            console.log("Closed");
            if (this.oDialog)
            {
                this.oDialog.close();
                sap.m.MessageToast.show("closed");
            }
            else
            {
                console.error("Dialog instance is not created");
            }
        },
        onSaveEmployee: async function ()
        {
            const oPayload = this.getView().getModel("emp").getData();
            console.log("Payload:", oPayload);
            const oModel = this.getView().getModel();
            const oAction = oModel.bindAction("/addEmployee");
            oAction.setParameter("data", oPayload);
            try
            {
                const result = await oAction.execute();
                sap.m.MessageToast.show("Employee Saved Successfully!");
                this.byId("_IDGenDialog").close();

            }
            catch (err)
            {
                console.error("Error:", err);
                sap.m.MessageToast.show("Error saving: " + err.message);
            }
        }
    });
});