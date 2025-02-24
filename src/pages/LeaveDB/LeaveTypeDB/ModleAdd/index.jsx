
import React from 'react'
import PropTypes from 'prop-types'
import {alpha, Grid2, MenuItem} from '@mui/material'
import { Box, Modal,Paper,TableBody,TableCell,
  TableContainer,TableHead,TableRow,
  Table,TablePagination ,
  TableSortLabel,Toolbar,Typography,
  Checkbox,IconButton,Tooltip,TextField} from '@mui/material'
import { visuallyHidden } from '@mui/utils';
import Iconify from '../../../../components/iconify';
import KAinput from '../../../../components/KAinput';
const createData = (id,name,branch,department,position)=>{
  return {id,name,branch,department,position};
}
const rows = [
  createData(1, 'kang',"branch",'department','position'),
  createData(2, 'kang',"branch",'department','position'),
  createData(3, 'kang',"branch",'department','position'),
  createData(4, 'kang',"branch",'department','position'),
  createData(5, 'kang',"branch",'department','position'),
  createData(6, 'kang',"branch",'department','position'),
];
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}
function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}
const headCells = [
  {
    id: 'name',
    numeric: false,
    disablePadding: true,
    label: 'Employee ',
  },
  {
    id: 'branch',
    numeric: true,
    disablePadding: false,
    label: 'Brnach',
  },
];
const EnhancedTableHead = (props) => {
  const { onSelectAllClick, order, orderBy, numSelected, rowCount, onRequestSort } =
  props;
const createSortHandler = (property) => (event) => {
  onRequestSort(event, property);
};
return (
  <TableHead>
    <TableRow>
      <TableCell padding="checkbox">
        <Checkbox
          color="primary"
          indeterminate={numSelected > 0 && numSelected < rowCount}
          checked={rowCount > 0 && numSelected === rowCount}
          onChange={onSelectAllClick}
          inputProps={{
            'aria-label': 'select all desserts',
          }}
        />
      </TableCell>
      {headCells.map((headCell) => (
        <TableCell
          key={headCell.id}
          align={headCell.numeric ? 'center' : 'left'}
          padding={headCell.disablePadding ? 'none' : 'normal'}
          sortDirection={orderBy === headCell.id ? order : false}
        >
          <TableSortLabel
            active={orderBy === headCell.id}
            direction={orderBy === headCell.id ? order : 'asc'}
            onClick={createSortHandler(headCell.id)}
          >
            {headCell.label}
            {orderBy === headCell.id ? (
              <Box component="span" sx={visuallyHidden}>
                {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
              </Box>
            ) : null}
          </TableSortLabel>
        </TableCell>
      ))}
    </TableRow>
  </TableHead>
);
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};
function EnhancedTableToolbar(props) {
  const { numSelected } = props;
  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          bgcolor:"#6D9F33"
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: '1 1 100%' }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Box sx={{display:"flex",color:"white", alignItems:"center"}}>
          <Iconify icon="material-symbols:groups" width={40}/>
          <Typography
          sx={{ flex: '1 1 100%',marginLeft:1}}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Employee Assign
        </Typography>
        </Box>
      )}
      {numSelected > 0 ? (
        <Tooltip title="Add">
          <IconButton sx={{color:"#1340D1"}} >
            <Iconify icon="material-symbols:add" width={20}/>
            <Typography sx={{marginLeft:1}}>Assign</Typography>
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            {/* <Iconify icon="material-symbols:filter-list"/> */}
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
};
const ModleAdd = ({open,handleClose,name}) => {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('name');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  // const [dense, setDense] = React.useState(false);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };
     
  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.id);
        setSelected(newSelected);
        return;
      }
        setSelected([]);
    };
     
  const handleClick = (event, id) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];
     
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
      selected.slice(0, selectedIndex),
      selected.slice(selectedIndex + 1),
    );
      }
        setSelected(newSelected);
       };
     
       const handleChangePage = (event, newPage) => {
         setPage(newPage);
       };
     
       const handleChangeRowsPerPage = (event) => {
         setRowsPerPage(parseInt(event.target.value, 10));
         setPage(0);
       };
     
       // const handleChangeDense = (event) => {
       //   setDense(event.target.checked);
       // };
     
       // Avoid a layout jump when reaching the last page with empty rows.
       const emptyRows =
         page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;
     
       const visibleRows = React.useMemo(
         () =>
           [...rows]
             .sort(getComparator(order, orderBy))
             .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
         [order, orderBy, page, rowsPerPage],
       );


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
                    padding:"20px"}}>
            <Box>
              <Typography id="modal-modal-title" variant="h6" component="h2" marginBottom={2}>
                Employee Assign
              </Typography>
              <Grid2 container spacing={2} marginBottom={4}>
                <Grid2 size={4}>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "15px", fontWeight: "bold" }}
                  >
                    Branch<span className=" text-red-900 , ml-2 ">*</span>
                  </Typography>
                  <TextField
                    select
                    sx={KAinput.filter}
                    
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Branch1">Branch1</MenuItem>
                  </TextField>
                </Grid2>
                <Grid2 size={4}>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "15px", fontWeight: "bold" }}
                  >
                    Department<span className=" text-red-900 , ml-2 ">*</span>
                  </Typography>
                  <TextField
                    select
                    sx={KAinput.filter}
                    
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Branch1">Branch1</MenuItem>
                  </TextField>
                </Grid2>
                <Grid2 size={4}>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "15px", fontWeight: "bold" }}
                  >
                    Position<span className=" text-red-900 , ml-2 ">*</span>
                  </Typography>
                  <TextField
                    select
                    sx={KAinput.filter}
                    
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Branch1">Branch1</MenuItem>
                  </TextField>
                </Grid2>
              </Grid2>
            </Box>
           <Paper sx={{ width: '100%', mb: 2 }}>
             <EnhancedTableToolbar numSelected={selected.length} />
             <TableContainer>
               <Table
                 sx={{ minWidth: 750 }}
                 aria-labelledby="tableTitle"
               //   size={dense ? 'small' : 'medium'}
               >
                 <EnhancedTableHead
                   numSelected={selected.length}
                   order={order}
                   orderBy={orderBy}
                   onSelectAllClick={handleSelectAllClick}
                   onRequestSort={handleRequestSort}
                   rowCount={rows.length}
                 />
                 <TableBody>
                   {visibleRows.map((row, index) => {
                     const isItemSelected = selected.includes(row.id);
                     const labelId2 = `enhanced-table-checkbox-${index}`;
                     return (
                       <TableRow
                         hover
                         onClick={(event) => handleClick(event, row.id)}
                         role="checkbox"
                         aria-checked={isItemSelected}
                         tabIndex={-1}
                         key={row.id}
                         selected={isItemSelected}
                         sx={{ cursor: 'pointer' }}
                       >
                         <TableCell padding="checkbox">
                           <Checkbox
                             color="primary"
                             checked={isItemSelected}
                             inputProps={{
                               'aria-labelledby': labelId2,
                             }}
                           />
                         </TableCell>
                         <TableCell
                           component="th"
                           id={labelId2}
                           scope="row"
                           padding="none"
                         >
                           {row.name}
                          
                           <Typography sx={{ fontSize: "12px" ,color:"gray"}}>
                               {row.department}
                           </Typography>
                           <Typography sx={{ fontSize: "12px" ,color:"gray"}}>
                               {row.position}
                           </Typography>
                         </TableCell>
                         <TableCell align="center">
                           {row.branch}
                         </TableCell>
                       </TableRow>
                     );
                   })}
                   {emptyRows > 0 && (
                     <TableRow
                       style={{
                       //   height: (dense ? 33 : 53) * emptyRows,
                       }}
                     >
                       <TableCell colSpan={6} />
                     </TableRow>
                   )}
                 </TableBody>
               </Table>
             </TableContainer>
             <TablePagination
               rowsPerPageOptions={[5, 10, 25]}
               component="div"
               count={rows.length}
               rowsPerPage={rowsPerPage}
               page={page}
               onPageChange={handleChangePage}
               onRowsPerPageChange={handleChangeRowsPerPage}
             />
           </Paper>
           {/* <FormControlLabel
             control={<Switch checked={dense} onChange={handleChangeDense} />}
             label="Dense padding"
           /> */}
         </Box>
        </Modal>
    </div>
  )
}

export default ModleAdd
