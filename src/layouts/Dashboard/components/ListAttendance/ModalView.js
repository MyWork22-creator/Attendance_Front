import React from 'react'
import { Box, Modal,Button,Typography } from '@mui/material'



const ModalView = ({open ,reason ,handleClose}) => {
    
    return (
      <div>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={{position:"absolute" , top:"50%",left:"50%",
                    transform:"translate(-50%,-50%)" ,bgcolor:"white",
                    padding:"20px",lg:{width:"400px",height:"200px"}}}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Text in a modal
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              {reason || "No Reason!"}
            </Typography>
          </Box>
        </Modal>
      </div>
    );
}

export default ModalView
