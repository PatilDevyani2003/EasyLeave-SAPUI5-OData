sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
  ],
  (Controller, MessageToast, MessageBox) => {
    "use strict";

    return Controller.extend(
      "com.devyani.easyleave.controller.Manager",
      {

        // Approve Leave
        onApproveLeave(oEvent) {

          var oContext = oEvent
            .getSource()
            .getBindingContext();

          var oLeave = oContext.getObject();

          MessageBox.confirm(
            "Are you sure you want to approve Leave " +
            oLeave.LeaveId +
            "?",
            {
              title: "Approve Leave",

              actions: [
                MessageBox.Action.CANCEL,
                MessageBox.Action.OK
              ],

              emphasizedAction: MessageBox.Action.OK,

              onClose: function (sAction) {

                if (sAction !== MessageBox.Action.OK) {
                  return;
                }

                this._updateLeaveStatus(
                  oLeave,
                  "Approved"
                );

              }.bind(this)
            }
          );
        },


        // Reject Leave
        onRejectLeave(oEvent) {

          var oContext = oEvent
            .getSource()
            .getBindingContext();

          var oLeave = oContext.getObject();

          MessageBox.confirm(
            "Are you sure you want to reject Leave " +
            oLeave.LeaveId +
            "?",
            {
              title: "Reject Leave",

              actions: [
                MessageBox.Action.CANCEL,
                MessageBox.Action.OK
              ],

              emphasizedAction: MessageBox.Action.OK,

              onClose: function (sAction) {

                if (sAction !== MessageBox.Action.OK) {
                  return;
                }

                this._updateLeaveStatus(
                  oLeave,
                  "Rejected"
                );

              }.bind(this)
            }
          );
        },


        // Update Leave Status
        _updateLeaveStatus(oLeave, sStatus) {

          var oModel = this
            .getOwnerComponent()
            .getModel();

          oModel.update(
            "/LeaveSet(" + oLeave.LeaveId + ")",
            {
              Status: sStatus
            },
            {
              success: function () {

                MessageToast.show(
                  "Leave " +
                  oLeave.LeaveId +
                  " " +
                  sStatus.toLowerCase() +
                  " successfully"
                );

                oModel.refresh(true);
              },

              error: function () {

                MessageBox.error(
                  "Unable to update Leave " +
                  oLeave.LeaveId +
                  ". Please try again."
                );

              }
            }
          );
        }

      }
    );
  }
);