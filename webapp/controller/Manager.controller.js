sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",

  ],
  (Controller, MessageToast) => {

    "use strict";

    return Controller.extend(
      "com.devyani.easyleave.controller.Manager",
      {

        onApproveLeave(oEvent) {

          var oContext = oEvent
            .getSource()
            .getBindingContext();

          var oLeave = oContext.getObject();

          var oModel = this
            .getOwnerComponent()
            .getModel();

          oModel.update(
            "/LeaveSet(" + oLeave.LeaveId + ")",
            {
              Status: "Approved"
            },
            {
              success: function () {

                MessageToast.show(
                  "Leave " +
                  oLeave.LeaveId +
                  " approved successfully"
                );

                oModel.refresh(true);

              },

              error: function (oError) {

                console.error(
                  "Leave approval failed",
                  oError
                );

              }
            }
          );
        },
        onRejectLeave(oEvent) {

          var oContext = oEvent
            .getSource()
            .getBindingContext();

          var oLeave = oContext.getObject();

          var oModel = this
            .getOwnerComponent()
            .getModel();

          oModel.update(
            "/LeaveSet(" + oLeave.LeaveId + ")",
            {
              Status: "Rejected"
            },
            {
              success: function () {

                MessageToast.show(
                  "Leave " +
                  oLeave.LeaveId +
                  " rejected successfully"
                );

                oModel.refresh(true);

              },

              error: function (oError) {

                console.error(
                  "Leave rejection failed",
                  oError
                );

              }
            }
          );
        }

      }
    );
  }
);