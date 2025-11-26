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
        {   var oSelectedItem = oEvent.getSource().getSelectedItem();
            var oCtx = oSelectedItem.getBindingContext(); 
            var oData = oCtx.getObject(); 
            var oSelectedModel = new sap.ui.model.json.JSONModel(oData); 
            this.getView().setModel(oSelectedModel, "selected"); 
            this.getView().byId("_IDGenPanel").setVisible(true); 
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
        }
    });
});